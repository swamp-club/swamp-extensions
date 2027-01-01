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

// Auto-generated extension model for @swamp/azure/apimanagement/service-product
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/service/products.
 *
 * Product details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}",
    "lro": false,
    "query": [
      {
        "arg": "deleteSubscriptions",
        "wire": "deleteSubscriptions",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products",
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
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "expandGroups",
        "wire": "expandGroups",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "listByProduct": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/apis",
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
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "checkEntityExists": {
    "verb": "HEAD",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/apis/{apiId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
    "pathArgs": {
      "apiId": "apiId",
    },
  },
  "productApiDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/apis/{apiId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "pathArgs": {
      "apiId": "apiId",
    },
  },
  "productGroupListByProduct": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/groups",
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
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "productGroupCheckEntityExists": {
    "verb": "HEAD",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/groups/{groupId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
    "pathArgs": {
      "groupId": "groupId",
    },
  },
  "productGroupDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/groups/{groupId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "pathArgs": {
      "groupId": "groupId",
    },
  },
  "productContractsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/subscriptions",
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
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "productPolicyGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/policy",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-10-10",
    ],
  },
  "productApiCreateOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/apis/{apiId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "pathArgs": {
      "apiId": "apiId",
    },
  },
  "productGroupCreateOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/groups/{groupId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "pathArgs": {
      "groupId": "groupId",
    },
  },
  "productPolicyDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/policy",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-10-10",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "productPolicyCreateOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}/policy",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": false,
    "versions": [
      "2016-10-10",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "service/products",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/products/{productId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "productId": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "fieldVersions": [
      [
        "properties",
        "2017-03-01",
        null,
      ],
      [
        "properties.description",
        "2017-03-01",
        null,
      ],
      [
        "properties.terms",
        "2017-03-01",
        null,
      ],
      [
        "properties.subscriptionRequired",
        "2017-03-01",
        null,
      ],
      [
        "properties.approvalRequired",
        "2017-03-01",
        null,
      ],
      [
        "properties.subscriptionsLimit",
        "2017-03-01",
        null,
      ],
      [
        "properties.authenticationType",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.application",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.application.entra",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.application.entra.applicationId",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.application.entra.audience",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.state",
        "2017-03-01",
        null,
      ],
      [
        "properties.displayName",
        "2017-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ProductApplicationContractEntraInput = z.object({
  "applicationId": z.string().describe(
    "Product facing EntraID application client ID.",
  ).nullish(),
  "audience": z.string().describe(
    "The EntraID application audience claim. The audience claim is used to validate the token.",
  ).nullish(),
});

const ProductEntityBaseParametersApplicationInput = z.object({
  "entra": ProductApplicationContractEntraInput.describe(
    "Specifies Microsoft Entra settings needed to authorize product API calls using client application with Microsoft Entra OAuth token.",
  ).nullish(),
});

const ProductApplicationContractEntraCreate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "audience": z.string().nullish(),
});

const ProductEntityBaseParametersApplicationCreate: z.ZodType = z.object({
  "entra": ProductApplicationContractEntraCreate.nullish(),
});

const ProductContractPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "terms": z.string().nullish(),
  "subscriptionRequired": z.boolean().nullish(),
  "approvalRequired": z.boolean().nullish(),
  "subscriptionsLimit": z.number().int().nullish(),
  "authenticationType": z.array(z.string()).nullish(),
  "application": ProductEntityBaseParametersApplicationCreate.nullish(),
  "state": z.string().nullish(),
  "displayName": z.string().nullish(),
});

const ProductApplicationContractEntraUpdate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "audience": z.string().nullish(),
});

const ProductEntityBaseParametersApplicationUpdate: z.ZodType = z.object({
  "entra": ProductApplicationContractEntraUpdate.nullish(),
});

const ProductUpdatePropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "terms": z.string().nullish(),
  "subscriptionRequired": z.boolean().nullish(),
  "approvalRequired": z.boolean().nullish(),
  "subscriptionsLimit": z.number().int().nullish(),
  "authenticationType": z.array(z.string()).nullish(),
  "application": ProductEntityBaseParametersApplicationUpdate.nullish(),
  "state": z.string().nullish(),
  "displayName": z.string().nullish(),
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

const ProductApplicationContractEntra = z.looseObject({
  "applicationId": z.string().describe(
    "Product facing EntraID application client ID.",
  ).nullish(),
  "audience": z.string().describe(
    "The EntraID application audience claim. The audience claim is used to validate the token.",
  ).nullish(),
});

const ProductEntityBaseParametersApplication = z.looseObject({
  "entra": ProductApplicationContractEntra.describe(
    "Specifies Microsoft Entra settings needed to authorize product API calls using client application with Microsoft Entra OAuth token.",
  ).nullish(),
});

const ProductContractProperties = z.looseObject({
  "description": z.string().describe(
    "Product description. May include HTML formatting tags.",
  ).nullish(),
  "terms": z.string().describe(
    "Product terms of use. Developers trying to subscribe to the product will be presented and required to accept these terms before they can complete the subscription process.",
  ).nullish(),
  "subscriptionRequired": z.boolean().describe(
    'Whether a product subscription is required for accessing APIs included in this product. If true, the product is referred to as "protected" and a valid subscription key is required for a request to an API included in the product to succeed. If false, the product is referred to as "open" and requests to an API included in the product can be made without a subscription key. If property is omitted when creating a new product it\'s value is assumed to be true.',
  ).nullish(),
  "approvalRequired": z.boolean().describe(
    "whether subscription approval is required. If false, new subscriptions will be approved automatically enabling developers to call the product’s APIs immediately after subscribing. If true, administrators must manually approve the subscription before the developer can any of the product’s APIs. Can be present only if subscriptionRequired property is present and has a value of false.",
  ).nullish(),
  "subscriptionsLimit": z.number().int().describe(
    "Whether the number of subscriptions a user can have to this product at the same time. Set to null or omit to allow unlimited per user subscriptions. Can be present only if subscriptionRequired property is present and has a value of false.",
  ).nullish(),
  "authenticationType": z.array(z.string()).describe(
    "Type of supported authentication for the product. The application configuration is required for application-token authentication type. The subscription-key authentication type is used by default. If the property is omitted, the subscription-key authentication type is used.",
  ).nullish(),
  "application": ProductEntityBaseParametersApplication.describe(
    "Specifies identity provider settings needed to authorize applications API calls.",
  ).nullish(),
  "state": z.string().describe(
    "whether product is published or not. Published products are discoverable by users of developer portal. Non published products are visible only to administrators. Default state of Product is notPublished.",
  ).nullish(),
  "displayName": z.string().describe("Product name.").nullish(),
});

const ProductContract = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Product identifier. Must be unique in the current API Management service instance.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProductContractProperties.describe(
    "Product entity contract properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ProductContractPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ProductUpdatePropertiesUpdate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "name": z.string().describe(
    "Name of the service-product (path parameter productId).",
  ).optional(),
  "properties": z.object({
    "description": z.string().describe(
      "Product description. May include HTML formatting tags.",
    ).nullish(),
    "terms": z.string().describe(
      "Product terms of use. Developers trying to subscribe to the product will be presented and required to accept these terms before they can complete the subscription process.",
    ).nullish(),
    "subscriptionRequired": z.boolean().describe(
      'Whether a product subscription is required for accessing APIs included in this product. If true, the product is referred to as "protected" and a valid subscription key is required for a request to an API included in the product to succeed. If false, the product is referred to as "open" and requests to an API included in the product can be made without a subscription key. If property is omitted when creating a new product it\'s value is assumed to be true.',
    ).nullish(),
    "approvalRequired": z.boolean().describe(
      "whether subscription approval is required. If false, new subscriptions will be approved automatically enabling developers to call the product’s APIs immediately after subscribing. If true, administrators must manually approve the subscription before the developer can any of the product’s APIs. Can be present only if subscriptionRequired property is present and has a value of false.",
    ).nullish(),
    "subscriptionsLimit": z.number().int().describe(
      "Whether the number of subscriptions a user can have to this product at the same time. Set to null or omit to allow unlimited per user subscriptions. Can be present only if subscriptionRequired property is present and has a value of false.",
    ).nullish(),
    "authenticationType": z.array(z.string()).describe(
      "Type of supported authentication for the product. The application configuration is required for application-token authentication type. The subscription-key authentication type is used by default. If the property is omitted, the subscription-key authentication type is used.",
    ).nullish(),
    "application": ProductEntityBaseParametersApplicationInput.describe(
      "Specifies identity provider settings needed to authorize applications API calls.",
    ).nullish(),
    "state": z.enum(["notPublished", "published"]).describe(
      "whether product is published or not. Published products are discoverable by users of developer portal. Non published products are visible only to administrators. Default state of Product is notPublished.",
    ).nullish(),
    "displayName": z.string().describe("Product name.").nullish(),
  }).describe("Product entity contract properties.").nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/service/products. Registered at `@swamp/azure/apimanagement/service-product`. */
export const model = {
  type: "@swamp/azure/apimanagement/service-product",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, serviceName, name, properties",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: productPolicyGet",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: productPolicyDelete, productPolicyCreateOrUpdate",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
      description:
        "Methods added: productApiCreateOrUpdate, productGroupCreateOrUpdate",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.4",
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
        "Microsoft.ApiManagement/service/products as last read from Azure",
      schema: ProductContract,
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
      description: "A service-product found by list, named from its ARM ID",
      schema: ProductContract,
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
        "Create the service-product, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. Not required when creating an entity, but required when updating an entity.",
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
        "Gets the details of the product specified by its identifier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-product is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update existing product details.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete product.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
        "deleteSubscriptions": z.boolean().describe(
          "Delete existing subscriptions associated with the product or not.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service-product resources; each is stored as an item named from its ARM ID. Operations: listByService.",
      arguments: z.object({
        listOperation: z.enum(["listByService"]).default("listByService")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| name | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| displayName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| description | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| terms | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| state | filter | eq |     |</br>| groups | expand |     |     |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "expandGroups": z.boolean().describe(
          "When set to true, the response contains an array of groups that have visibility to the product. The default is false.",
        ).optional(),
        "tags": z.string().describe(
          "Products which are part of a specific tag.",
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
    "listByProduct": {
      description: "Lists a collection of the APIs associated with a product.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| name | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| displayName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| description | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| serviceUrl | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| path | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByProduct"],
          "listByProduct",
          args,
          false,
        ),
    },
    "checkEntityExists": {
      description:
        "Checks that API entity specified by identifier is associated with the Product entity.",
      arguments: z.object({
        "apiId": z.string().describe("Path parameter apiId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkEntityExists"],
          "checkEntityExists",
          args,
          true,
        ),
    },
    "productApiDelete": {
      description: "Deletes the specified API from the specified product.",
      arguments: z.object({
        "apiId": z.string().describe("Path parameter apiId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["productApiDelete"],
          "productApiDelete",
          args,
          true,
        ),
    },
    "productGroupListByProduct": {
      description:
        "Lists the collection of developer groups associated with the specified product.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| name | filter | ge, le, eq, ne, gt, lt |     |</br>| displayName | filter | eq, ne |     |</br>| description | filter | eq, ne |     |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["productGroupListByProduct"],
          "productGroupListByProduct",
          args,
          false,
        ),
    },
    "productGroupCheckEntityExists": {
      description:
        "Checks that Group entity specified by identifier is associated with the Product entity.",
      arguments: z.object({
        "groupId": z.string().describe("Path parameter groupId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["productGroupCheckEntityExists"],
          "productGroupCheckEntityExists",
          args,
          true,
        ),
    },
    "productGroupDelete": {
      description:
        "Deletes the association between the specified group and product.",
      arguments: z.object({
        "groupId": z.string().describe("Path parameter groupId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["productGroupDelete"],
          "productGroupDelete",
          args,
          true,
        ),
    },
    "productContractsList": {
      description:
        "Lists the collection of subscriptions to the specified product.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| name | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| displayName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| stateComment | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| ownerId | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| scope | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| userId | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| productId | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| state | filter | eq |     |</br>| user | expand |     |     |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["productContractsList"],
          "productContractsList",
          args,
          false,
          "secretResult",
        ),
    },
    "productPolicyGet": {
      description: "Get the policy configuration at the Product level.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["productPolicyGet"],
          "productPolicyGet",
          args,
          false,
        ),
    },
    "productApiCreateOrUpdate": {
      description: "Adds an API to the specified product.",
      arguments: z.object({
        "apiId": z.string().describe("Path parameter apiId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["productApiCreateOrUpdate"],
          "productApiCreateOrUpdate",
          args,
          true,
        ),
    },
    "productGroupCreateOrUpdate": {
      description:
        "Adds the association between the specified developer group with the specified product.",
      arguments: z.object({
        "groupId": z.string().describe("Path parameter groupId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["productGroupCreateOrUpdate"],
          "productGroupCreateOrUpdate",
          args,
          true,
        ),
    },
    "productPolicyDelete": {
      description: "Deletes the policy configuration at the Product.",
      arguments: z.object({
        "If-Match": z.string().describe(
          'The entity state (Etag) version of the product policy to update. A value of "*" can be used for If-Match to unconditionally apply the operation.',
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["productPolicyDelete"],
          "productPolicyDelete",
          args,
          true,
        ),
    },
    "productPolicyCreateOrUpdate": {
      description: "Creates or updates policy configuration for the Product.",
      arguments: z.object({
        "If-Match": z.string().describe(
          'The entity state (Etag) version of the product policy to update. A value of "*" can be used for If-Match to unconditionally apply the operation.',
        ),
        "body": z.unknown().describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["productPolicyCreateOrUpdate"],
          "productPolicyCreateOrUpdate",
          args,
          true,
        ),
    },
  },
};
