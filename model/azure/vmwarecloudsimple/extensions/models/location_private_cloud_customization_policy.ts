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

// Auto-generated extension model for @swamp/azure/vmwarecloudsimple/location-private-cloud-customization-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.VMwareCloudSimple/locations/privateClouds/customizationPolicies.
 *
 * Returns customization policy by its name
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.VMwareCloudSimple/locations/{regionId}/privateClouds/{pcName}/customizationPolicies/{customizationPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-04-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.VMwareCloudSimple/locations/{regionId}/privateClouds/{pcName}/customizationPolicies",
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
      "2019-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.VMwareCloudSimple",
    "resourceType": "locations/privateClouds/customizationPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.VMwareCloudSimple/locations/{regionId}/privateClouds/{pcName}/customizationPolicies/{customizationPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "regionId": "regionId",
      "pcName": "pcName",
      "customizationPolicyName": "name",
    },
    "knownApiVersions": [
      "2019-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CustomizationHostName = z.looseObject({
  "name": z.string().describe("Hostname").nullish(),
  "type": z.string().describe("Type of host name").nullish(),
});

const CustomizationIdentity = z.looseObject({
  "data": z.string().describe("Windows Text Identity. Prepared data").nullish(),
  "hostName": CustomizationHostName.describe(
    "Virtual machine host name settings",
  ).nullish(),
  "type": z.string().describe("Identity type").nullish(),
  "userData": z.looseObject({
    "isPasswordPredefined": z.boolean().describe(
      "Is password predefined in customization policy",
    ).nullish(),
  }).describe("Windows Identity. User data customization").nullish(),
});

const CustomizationIPAddress = z.looseObject({
  "argument": z.string().describe("Argument when Custom ip type is selected")
    .nullish(),
  "ipAddress": z.string().describe(
    "Defined Ip Address when Fixed ip type is selected",
  ).nullish(),
  "type": z.string().describe("Customization Specification ip type").nullish(),
});

const CustomizationIPSettings = z.looseObject({
  "gateway": z.array(z.string()).describe("The list of gateways").nullish(),
  "ip": CustomizationIPAddress.describe("Ip address customization settings")
    .nullish(),
  "subnetMask": z.string().describe("Adapter subnet mask").nullish(),
});

const CustomizationNicSetting = z.looseObject({
  "adapter": CustomizationIPSettings.describe("The list of adapters' settings")
    .nullish(),
  "macAddress": z.string().describe("NIC mac address").nullish(),
});

const CustomizationSpecification = z.looseObject({
  "identity": CustomizationIdentity.describe(
    "Customization Identity. It contains data about user and hostname",
  ).nullish(),
  "nicSettings": z.array(CustomizationNicSetting).describe(
    "Network interface settings",
  ).nullish(),
});

const CustomizationPolicyProperties = z.looseObject({
  "description": z.string().describe("Policy description").nullish(),
  "privateCloudId": z.string().describe("The Private cloud id").nullish(),
  "specification": CustomizationSpecification.describe(
    "Detailed customization policy specification",
  ).nullish(),
  "type": z.string().describe("The type of customization (Linux or Windows)")
    .nullish(),
  "version": z.string().describe("Policy version").nullish(),
});

const CustomizationPolicy = z.looseObject({
  "id": z.string().describe("Customization policy azure id").nullish(),
  "location": z.string().describe("Azure region").nullish(),
  "name": z.string().describe("Customization policy name").nullish(),
  "properties": CustomizationPolicyProperties.describe(
    "Customization Policy properties",
  ).nullish(),
  "type": z.string().nullish(),
});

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
  "regionId": z.string().describe("Path parameter regionId.").optional(),
  "pcName": z.string().describe("Path parameter pcName.").optional(),
  "name": z.string().describe(
    "Name of the location-private-cloud-customization-policy (path parameter customizationPolicyName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.VMwareCloudSimple/locations/privateClouds/customizationPolicies. Registered at `@swamp/azure/vmwarecloudsimple/location-private-cloud-customization-policy`. */
export const model = {
  type:
    "@swamp/azure/vmwarecloudsimple/location-private-cloud-customization-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, regionId, pcName, name",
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
        "Microsoft.VMwareCloudSimple/locations/privateClouds/customizationPolicies as last read from Azure",
      schema: CustomizationPolicy,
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
        "A location-private-cloud-customization-policy found by list, named from its ARM ID",
      schema: CustomizationPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Returns customization policy by its name",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-private-cloud-customization-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-private-cloud-customization-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the list operation. only type is allowed here as a filter e.g. $filter=type eq 'xxxx'",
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
  },
};
