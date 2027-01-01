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

// Auto-generated extension model for @swamp/azure/network/bastion-host
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/bastionHosts.
 *
 * Bastion Host resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/bastionHosts/{bastionHostName}",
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
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/bastionHosts/{bastionHostName}",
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
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/bastionHosts/{bastionHostName}",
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
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2019-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/bastionHosts/{bastionHostName}",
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
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/bastionHosts",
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
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/bastionHosts",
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
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
    ],
  },
  "putBastionShareableLink": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/bastionHosts/{bastionHostName}/createShareableLinks",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "vms",
        "wire": "vms",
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
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
    ],
  },
  "deleteBastionShareableLink": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/bastionHosts/{bastionHostName}/deleteShareableLinks",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "vms",
        "wire": "vms",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
    ],
  },
  "deleteBastionShareableLinkByToken": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/bastionHosts/{bastionHostName}/deleteShareableLinksByToken",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "tokens",
        "wire": "tokens",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
    ],
  },
  "getBastionShareableLink": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/bastionHosts/{bastionHostName}/getShareableLinks",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "vms",
        "wire": "vms",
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
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
    ],
  },
  "getActiveSessions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/bastionHosts/{bastionHostName}/getActiveSessions",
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
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
    ],
  },
  "disconnectActiveSessions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/bastionHosts/{bastionHostName}/disconnectActiveSessions",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "sessionIds",
        "wire": "sessionIds",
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
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "bastionHosts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/bastionHosts/{bastionHostName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "bastionHostName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties.virtualNetwork",
        "2023-05-01",
        null,
      ],
      [
        "properties.virtualNetwork.id",
        "2023-05-01",
        null,
      ],
      [
        "properties.networkAcls",
        "2023-05-01",
        null,
      ],
      [
        "properties.networkAcls.ipRules",
        "2023-05-01",
        null,
      ],
      [
        "properties.networkAcls.ipRules[].addressPrefix",
        "2023-05-01",
        null,
      ],
      [
        "properties.scaleUnits",
        "2021-03-01",
        null,
      ],
      [
        "properties.disableCopyPaste",
        "2021-03-01",
        null,
      ],
      [
        "properties.enableFileCopy",
        "2021-03-01",
        null,
      ],
      [
        "properties.enableIpConnect",
        "2021-03-01",
        null,
      ],
      [
        "properties.enableShareableLink",
        "2021-03-01",
        null,
      ],
      [
        "properties.enableTunneling",
        "2021-03-01",
        null,
      ],
      [
        "properties.enableKerberos",
        "2022-11-01",
        null,
      ],
      [
        "properties.enableSessionRecording",
        "2024-01-01",
        null,
      ],
      [
        "properties.enablePrivateOnlyBastion",
        "2024-05-01",
        null,
      ],
      [
        "properties.sessionRecordingConfiguration",
        "2026-01-01",
        null,
      ],
      [
        "properties.sessionRecordingConfiguration.identity",
        "2025-05-01",
        null,
      ],
      [
        "properties.sessionRecordingConfiguration.identity.type",
        "2025-05-01",
        null,
      ],
      [
        "properties.sessionRecordingConfiguration.identity.userAssignedIdentityId",
        "2025-05-01",
        null,
      ],
      [
        "properties.sessionRecordingConfiguration.blobContainerUri",
        "2025-05-01",
        null,
      ],
      [
        "zones",
        "2023-09-01",
        null,
      ],
      [
        "sku",
        "2021-02-01",
        null,
      ],
      [
        "sku.name",
        "2021-02-01",
        null,
      ],
      [
        "identity",
        "2026-01-01",
        null,
      ],
      [
        "identity.type",
        "2025-05-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const BastionHostIPConfigurationPropertiesFormatInput = z.object({
  "subnet": SubResourceInput.describe("Reference of the subnet resource."),
  "publicIPAddress": SubResourceInput.describe(
    "Reference of the PublicIP resource. Null for private only bastion",
  ).nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "Private IP allocation method. Known values: Static, Dynamic.",
  ).nullish(),
});

const BastionHostIPConfigurationInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": BastionHostIPConfigurationPropertiesFormatInput.describe(
    "Represents the ip configuration associated with the resource.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
});

const IPRuleInput = z.object({
  "addressPrefix": z.string().describe(
    "Specifies the IP or IP range in CIDR format. Only IPV4 address is allowed.",
  ).nullish(),
});

const BastionHostPropertiesFormatNetworkAclsInput = z.object({
  "ipRules": z.array(IPRuleInput).describe(
    "Sets the IP ACL rules for Developer Bastion Host.",
  ).nullish(),
});

const SessionRecordingIdentityInput = z.object({
  "type": z.string().describe(
    "The type of identity to use Known values: SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentityId": z.string().describe(
    "User assigned identity to use for accessing blob container Uri. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identity type systemAssigned.",
  ).nullish(),
});

const BastionSessionRecordingConfigurationInput = z.object({
  "identity": SessionRecordingIdentityInput.describe(
    "The identity to use for accessing the blob container where recordings will be stored",
  ),
  "blobContainerUri": z.string().describe(
    "The blob container to store the recordings. Ex: https://contosostorage.blob.core.windows.net/contosorecordings.",
  ),
});

const BastionHostPropertiesFormatInput = z.object({
  "ipConfigurations": z.array(BastionHostIPConfigurationInput).describe(
    "IP configuration of the Bastion Host resource.",
  ).nullish(),
  "dnsName": z.string().describe(
    "FQDN for the endpoint on which bastion host is accessible.",
  ).nullish(),
  "virtualNetwork": SubResourceInput.describe(
    "Reference to an existing virtual network required for Developer Bastion Host only.",
  ).nullish(),
  "networkAcls": BastionHostPropertiesFormatNetworkAclsInput.nullish(),
  "scaleUnits": z.number().int().describe(
    "The scale units for the Bastion Host resource.",
  ).nullish(),
  "disableCopyPaste": z.boolean().describe(
    "Enable/Disable Copy/Paste feature of the Bastion Host resource.",
  ).nullish(),
  "enableFileCopy": z.boolean().describe(
    "Enable/Disable File Copy feature of the Bastion Host resource.",
  ).nullish(),
  "enableIpConnect": z.boolean().describe(
    "Enable/Disable IP Connect feature of the Bastion Host resource.",
  ).nullish(),
  "enableShareableLink": z.boolean().describe(
    "Enable/Disable Shareable Link of the Bastion Host resource.",
  ).nullish(),
  "enableTunneling": z.boolean().describe(
    "Enable/Disable Tunneling feature of the Bastion Host resource.",
  ).nullish(),
  "enableKerberos": z.boolean().describe(
    "Enable/Disable Kerberos feature of the Bastion Host resource.",
  ).nullish(),
  "enableSessionRecording": z.boolean().describe(
    "Enable/Disable Session Recording feature of the Bastion Host resource.",
  ).nullish(),
  "enablePrivateOnlyBastion": z.boolean().describe(
    "Enable/Disable Private Only feature of the Bastion Host resource.",
  ).nullish(),
  "sessionRecordingConfiguration": BastionSessionRecordingConfigurationInput
    .describe("The storage account and identity to use for session recording")
    .nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the sku of this Bastion Host. Known values: Basic, Standard, Developer, Premium.",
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

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const BastionHostIPConfigurationPropertiesFormatCreate: z.ZodType = z.object({
  "subnet": SubResourceCreate.nullish(),
  "publicIPAddress": SubResourceCreate.nullish(),
  "privateIPAllocationMethod": z.string().nullish(),
});

const BastionHostIPConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": BastionHostIPConfigurationPropertiesFormatCreate.nullish(),
  "name": z.string().nullish(),
});

const IPRuleCreate: z.ZodType = z.object({
  "addressPrefix": z.string().nullish(),
});

const BastionHostPropertiesFormatNetworkAclsCreate: z.ZodType = z.object({
  "ipRules": z.array(IPRuleCreate).nullish(),
});

const SessionRecordingIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentityId": z.string().nullish(),
});

const BastionSessionRecordingConfigurationCreate: z.ZodType = z.object({
  "identity": SessionRecordingIdentityCreate.nullish(),
  "blobContainerUri": z.string().nullish(),
});

const BastionHostPropertiesFormatCreate: z.ZodType = z.object({
  "ipConfigurations": z.array(BastionHostIPConfigurationCreate).nullish(),
  "dnsName": z.string().nullish(),
  "virtualNetwork": SubResourceCreate.nullish(),
  "networkAcls": BastionHostPropertiesFormatNetworkAclsCreate.nullish(),
  "scaleUnits": z.number().int().nullish(),
  "disableCopyPaste": z.boolean().nullish(),
  "enableFileCopy": z.boolean().nullish(),
  "enableIpConnect": z.boolean().nullish(),
  "enableShareableLink": z.boolean().nullish(),
  "enableTunneling": z.boolean().nullish(),
  "enableKerberos": z.boolean().nullish(),
  "enableSessionRecording": z.boolean().nullish(),
  "enablePrivateOnlyBastion": z.boolean().nullish(),
  "sessionRecordingConfiguration": BastionSessionRecordingConfigurationCreate
    .nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const VMInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

const BastionShareableLinkInput = z.object({
  "vm": VMInput.describe("Reference of the virtual machine resource."),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const BastionHostIPConfigurationPropertiesFormat = z.looseObject({
  "subnet": SubResource.describe("Reference of the subnet resource.").nullish(),
  "publicIPAddress": SubResource.describe(
    "Reference of the PublicIP resource. Null for private only bastion",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the bastion host IP configuration resource.",
  ).nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "Private IP allocation method.",
  ).nullish(),
});

const BastionHostIPConfiguration = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": BastionHostIPConfigurationPropertiesFormat.describe(
    "Represents the ip configuration associated with the resource.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Ip configuration type.").nullish(),
});

const IPRule = z.looseObject({
  "addressPrefix": z.string().describe(
    "Specifies the IP or IP range in CIDR format. Only IPV4 address is allowed.",
  ).nullish(),
});

const BastionHostPropertiesFormatNetworkAcls = z.looseObject({
  "ipRules": z.array(IPRule).describe(
    "Sets the IP ACL rules for Developer Bastion Host.",
  ).nullish(),
});

const SessionRecordingIdentity = z.looseObject({
  "type": z.string().describe("The type of identity to use").nullish(),
  "userAssignedIdentityId": z.string().describe(
    "User assigned identity to use for accessing blob container Uri. Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identity type systemAssigned.",
  ).nullish(),
});

const BastionSessionRecordingConfiguration = z.looseObject({
  "identity": SessionRecordingIdentity.describe(
    "The identity to use for accessing the blob container where recordings will be stored",
  ).nullish(),
  "blobContainerUri": z.string().describe(
    "The blob container to store the recordings. Ex: https://contosostorage.blob.core.windows.net/contosorecordings.",
  ).nullish(),
});

const BastionHostPropertiesFormat = z.looseObject({
  "ipConfigurations": z.array(BastionHostIPConfiguration).describe(
    "IP configuration of the Bastion Host resource.",
  ).nullish(),
  "dnsName": z.string().describe(
    "FQDN for the endpoint on which bastion host is accessible.",
  ).nullish(),
  "virtualNetwork": SubResource.describe(
    "Reference to an existing virtual network required for Developer Bastion Host only.",
  ).nullish(),
  "networkAcls": BastionHostPropertiesFormatNetworkAcls.nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the bastion host resource.",
  ).nullish(),
  "scaleUnits": z.number().int().describe(
    "The scale units for the Bastion Host resource.",
  ).nullish(),
  "disableCopyPaste": z.boolean().describe(
    "Enable/Disable Copy/Paste feature of the Bastion Host resource.",
  ).nullish(),
  "enableFileCopy": z.boolean().describe(
    "Enable/Disable File Copy feature of the Bastion Host resource.",
  ).nullish(),
  "enableIpConnect": z.boolean().describe(
    "Enable/Disable IP Connect feature of the Bastion Host resource.",
  ).nullish(),
  "enableShareableLink": z.boolean().describe(
    "Enable/Disable Shareable Link of the Bastion Host resource.",
  ).nullish(),
  "enableTunneling": z.boolean().describe(
    "Enable/Disable Tunneling feature of the Bastion Host resource.",
  ).nullish(),
  "enableKerberos": z.boolean().describe(
    "Enable/Disable Kerberos feature of the Bastion Host resource.",
  ).nullish(),
  "enableSessionRecording": z.boolean().describe(
    "Enable/Disable Session Recording feature of the Bastion Host resource.",
  ).nullish(),
  "enablePrivateOnlyBastion": z.boolean().describe(
    "Enable/Disable Private Only feature of the Bastion Host resource.",
  ).nullish(),
  "sessionRecordingConfiguration": BastionSessionRecordingConfiguration
    .describe("The storage account and identity to use for session recording")
    .nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("The name of the sku of this Bastion Host.")
    .nullish(),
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

const BastionHost = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the Bastion Host.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": BastionHostPropertiesFormat.describe(
    "Represents the bastion host resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting where the resource needs to come from.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "sku": Sku.describe("The sku of this Bastion Host.").nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The identity assigned to the Bastion Host resource",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": BastionHostPropertiesFormatCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "sku": SkuCreate.nullish(),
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
    "Name of the bastion-host (path parameter bastionHostName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": BastionHostPropertiesFormatInput.describe(
    "Represents the bastion host resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting where the resource needs to come from.",
  ).nullish(),
  "sku": SkuInput.describe("The sku of this Bastion Host.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The identity assigned to the Bastion Host resource",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/bastionHosts. Registered at `@swamp/azure/network/bastion-host`. */
export const model = {
  type: "@swamp/azure/network/bastion-host",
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
      description: "Microsoft.Network/bastionHosts as last read from Azure",
      schema: BastionHost,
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
      description: "A bastion-host found by list, named from its ARM ID",
      schema: BastionHost,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the bastion-host, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified Bastion Host.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the bastion-host is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates Tags or identity for BastionHost resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified Bastion Host.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List bastion-host resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "putBastionShareableLink": {
      description:
        "Creates a Bastion Shareable Links for all the VMs specified in the request.",
      arguments: z.object({
        "vms": z.array(BastionShareableLinkInput).describe(
          "List of VM references.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["putBastionShareableLink"],
          "putBastionShareableLink",
          args,
          true,
        ),
    },
    "deleteBastionShareableLink": {
      description:
        "Deletes the Bastion Shareable Links for all the VMs specified in the request.",
      arguments: z.object({
        "vms": z.array(BastionShareableLinkInput).describe(
          "List of VM references.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteBastionShareableLink"],
          "deleteBastionShareableLink",
          args,
          true,
        ),
    },
    "deleteBastionShareableLinkByToken": {
      description:
        "Deletes the Bastion Shareable Links for all the tokens specified in the request.",
      arguments: z.object({
        "tokens": z.array(z.string()).describe(
          "List of Bastion Shareable Link Token.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteBastionShareableLinkByToken"],
          "deleteBastionShareableLinkByToken",
          args,
          true,
        ),
    },
    "getBastionShareableLink": {
      description:
        "Return the Bastion Shareable Links for all the VMs specified in the request.",
      arguments: z.object({
        "vms": z.array(BastionShareableLinkInput).describe(
          "List of VM references.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getBastionShareableLink"],
          "getBastionShareableLink",
          args,
          false,
        ),
    },
    "getActiveSessions": {
      description:
        "Returns the list of currently active sessions on the Bastion.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getActiveSessions"],
          "getActiveSessions",
          args,
          false,
        ),
    },
    "disconnectActiveSessions": {
      description:
        "Returns the list of currently active sessions on the Bastion.",
      arguments: z.object({
        "sessionIds": z.array(z.string()).describe("List of session IDs.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disconnectActiveSessions"],
          "disconnectActiveSessions",
          args,
          true,
        ),
    },
  },
};
