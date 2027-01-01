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

// Auto-generated extension model for @swamp/azure/network-dns/dns-zone
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/dnsZones.
 *
 * Describes a DNS zone.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones/{zoneName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01-preview",
      "2018-05-01",
      "2018-03-01-preview",
      "2017-10-01",
      "2017-09-01",
      "2016-04-01",
      "2015-05-04-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones/{zoneName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01-preview",
      "2018-05-01",
      "2018-03-01-preview",
      "2017-10-01",
      "2017-09-01",
      "2016-04-01",
      "2015-05-04-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones/{zoneName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01-preview",
      "2018-05-01",
      "2018-03-01-preview",
      "2017-10-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones/{zoneName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-07-01-preview",
      "2018-05-01",
      "2018-03-01-preview",
      "2017-10-01",
      "2017-09-01",
      "2016-04-01",
      "2015-05-04-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01-preview",
      "2018-05-01",
      "2018-03-01-preview",
      "2017-10-01",
      "2017-09-01",
      "2016-04-01",
      "2015-05-04-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/dnszones",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01-preview",
      "2018-05-01",
      "2018-03-01-preview",
      "2017-10-01",
      "2017-09-01",
      "2016-04-01",
      "2015-05-04-preview",
    ],
  },
  "listByDnsZone": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones/{zoneName}/recordsets",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$recordsetnamesuffix",
        "wire": "$recordsetnamesuffix",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01-preview",
      "2018-05-01",
      "2018-03-01-preview",
      "2017-10-01",
      "2017-09-01",
      "2016-04-01",
      "2015-05-04-preview",
    ],
  },
  "listAllByDnsZone": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones/{zoneName}/all",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$recordsetnamesuffix",
        "wire": "$recordsetnamesuffix",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01-preview",
      "2018-05-01",
      "2018-03-01-preview",
      "2017-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "dnsZones",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones/{zoneName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "zoneName": "name",
    },
    "knownApiVersions": [
      "2023-07-01-preview",
      "2018-05-01",
      "2018-03-01-preview",
      "2017-10-01",
      "2017-09-01",
      "2016-04-01",
      "2015-05-04-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-07-01-preview",
        null,
      ],
      [
        "tags",
        "2016-04-01",
        null,
      ],
      [
        "location",
        "2016-04-01",
        null,
      ],
      [
        "properties",
        "2016-04-01",
        null,
      ],
      [
        "properties.zoneType",
        "2016-04-01",
        null,
      ],
      [
        "properties.registrationVirtualNetworks",
        "2018-05-01",
        null,
      ],
      [
        "properties.registrationVirtualNetworks[].id",
        "2018-05-01",
        null,
      ],
      [
        "properties.resolutionVirtualNetworks",
        "2018-05-01",
        null,
      ],
      [
        "properties.resolutionVirtualNetworks[].id",
        "2018-05-01",
        null,
      ],
      [
        "etag",
        "2016-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubResourceInput = z.object({
  "id": z.string().describe("Resource Id.").nullish(),
});

const ZonePropertiesInput = z.object({
  "zoneType": z.enum(["Public", "Private"]).describe(
    "The type of this DNS zone (Public or Private).",
  ).nullish(),
  "registrationVirtualNetworks": z.array(SubResourceInput).describe(
    "A list of references to virtual networks that register hostnames in this DNS zone. This is a only when ZoneType is Private.",
  ).nullish(),
  "resolutionVirtualNetworks": z.array(SubResourceInput).describe(
    "A list of references to virtual networks that resolve records in this DNS zone. This is a only when ZoneType is Private.",
  ).nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ZonePropertiesCreate: z.ZodType = z.object({
  "zoneType": z.string().nullish(),
  "registrationVirtualNetworks": z.array(SubResourceCreate).nullish(),
  "resolutionVirtualNetworks": z.array(SubResourceCreate).nullish(),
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

const SubResource = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
});

const DelegationSignerInfo = z.looseObject({
  "digestAlgorithmType": z.number().int().describe(
    "The digest algorithm type represents the standard digest algorithm number used to construct the digest. See: https://www.iana.org/assignments/ds-rr-types/ds-rr-types.xhtml",
  ).nullish(),
  "digestValue": z.string().describe(
    "The digest value is a cryptographic hash value of the referenced DNSKEY Resource Record.",
  ).nullish(),
  "record": z.string().describe(
    "The record represents a delegation signer (DS) record.",
  ).nullish(),
});

const SigningKey = z.looseObject({
  "delegationSignerInfo": z.array(DelegationSignerInfo).describe(
    "The delegation signer information.",
  ).nullish(),
  "flags": z.number().int().describe("The flags specifies how the key is used.")
    .nullish(),
  "keyTag": z.number().int().describe(
    "The key tag value of the DNSKEY Resource Record.",
  ).nullish(),
  "protocol": z.number().int().describe(
    "The protocol value. The value is always 3.",
  ).nullish(),
  "publicKey": z.string().describe(
    "The public key, represented as a Base64 encoding.",
  ).nullish(),
  "securityAlgorithmType": z.number().int().describe(
    "The security algorithm type represents the standard security algorithm number of the DNSKEY Resource Record. See: https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xhtml",
  ).nullish(),
});

const ZoneProperties = z.looseObject({
  "maxNumberOfRecordSets": z.number().int().describe(
    "The maximum number of record sets that can be created in this DNS zone.  This is a read-only property and any attempt to set this value will be ignored.",
  ).nullish(),
  "maxNumberOfRecordsPerRecordSet": z.number().int().describe(
    "The maximum number of records per record set that can be created in this DNS zone.  This is a read-only property and any attempt to set this value will be ignored.",
  ).nullish(),
  "numberOfRecordSets": z.number().int().describe(
    "The current number of record sets in this DNS zone.  This is a read-only property and any attempt to set this value will be ignored.",
  ).nullish(),
  "nameServers": z.array(z.string()).describe(
    "The name servers for this DNS zone. This is a read-only property and any attempt to set this value will be ignored.",
  ).nullish(),
  "zoneType": z.string().describe(
    "The type of this DNS zone (Public or Private).",
  ).nullish(),
  "registrationVirtualNetworks": z.array(SubResource).describe(
    "A list of references to virtual networks that register hostnames in this DNS zone. This is a only when ZoneType is Private.",
  ).nullish(),
  "resolutionVirtualNetworks": z.array(SubResource).describe(
    "A list of references to virtual networks that resolve records in this DNS zone. This is a only when ZoneType is Private.",
  ).nullish(),
  "signingKeys": z.array(SigningKey).describe("The list of signing keys.")
    .nullish(),
});

const Zone = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the DNS zone (without a terminating dot).",
  ).nullish(),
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
  "properties": ZoneProperties.describe("The properties of the zone.")
    .nullish(),
  "etag": z.string().describe("The etag of the zone.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ZonePropertiesCreate.nullish(),
  "etag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
  "name": z.string().describe("Name of the dns-zone (path parameter zoneName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ZonePropertiesInput.describe("The properties of the zone.")
    .nullish(),
  "etag": z.string().describe("The etag of the zone.").nullish(),
});

/** Swamp extension model for Microsoft.Network/dnsZones. Registered at `@swamp/azure/network-dns/dns-zone`. */
export const model = {
  type: "@swamp/azure/network-dns/dns-zone",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "Microsoft.Network/dnsZones as last read from Azure",
      schema: Zone,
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
      description: "A dns-zone found by list, named from its ARM ID",
      schema: Zone,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the dns-zone, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The etag of the DNS zone. Omit this value to always overwrite the current zone. Specify the last-seen etag value to prevent accidentally overwriting any concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new DNS zone to be created, but to prevent updating an existing zone. Other values will be ignored.",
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
        "Gets a DNS zone. Retrieves the zone properties, but not the record sets within the zone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the dns-zone is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a DNS zone. Does not modify DNS records within the zone.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The etag of the DNS zone. Omit this value to always overwrite the current zone. Specify the last-seen etag value to prevent accidentally overwriting any concurrent changes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a DNS zone. WARNING: All DNS records in the zone will also be deleted. This operation cannot be undone.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The etag of the DNS zone. Omit this value to always delete the current zone. Specify the last-seen etag value to prevent accidentally deleting any concurrent changes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List dns-zone resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of record sets to return. If not specified, returns up to 100 record sets.",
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
    "listByDnsZone": {
      description: "Lists all record sets in a DNS zone.",
      arguments: z.object({
        "$top": z.number().int().describe(
          "The maximum number of record sets to return. If not specified, returns up to 100 record sets.",
        ).optional(),
        "$recordsetnamesuffix": z.string().describe(
          "The suffix label of the record set name that has to be used to filter the record set enumerations. If this parameter is specified, Enumeration will return only records that end with .<recordSetNameSuffix>",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByDnsZone"],
          "listByDnsZone",
          args,
          false,
        ),
    },
    "listAllByDnsZone": {
      description: "Lists all record sets in a DNS zone.",
      arguments: z.object({
        "$top": z.number().int().describe(
          "The maximum number of record sets to return. If not specified, returns up to 100 record sets.",
        ).optional(),
        "$recordsetnamesuffix": z.string().describe(
          "The suffix label of the record set name that has to be used to filter the record set enumerations. If this parameter is specified, Enumeration will return only records that end with .<recordSetNameSuffix>",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAllByDnsZone"],
          "listAllByDnsZone",
          args,
          false,
        ),
    },
  },
};
