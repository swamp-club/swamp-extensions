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

// Auto-generated extension model for @swamp/azure/network-dns/private-dns-zone-cname-record-set
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/privateDnsZones/CNAME.
 *
 * Gets a record set.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateDnsZones/{privateZoneName}/CNAME/{relativeRecordSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01-preview",
      "2024-06-01",
      "2020-06-01",
      "2020-01-01",
      "2018-09-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateDnsZones/{privateZoneName}/CNAME/{relativeRecordSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01-preview",
      "2024-06-01",
      "2020-06-01",
      "2020-01-01",
      "2018-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateDnsZones/{privateZoneName}/CNAME/{relativeRecordSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01-preview",
      "2024-06-01",
      "2020-06-01",
      "2020-01-01",
      "2018-09-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateDnsZones/{privateZoneName}/CNAME/{relativeRecordSetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01-preview",
      "2024-06-01",
      "2020-06-01",
      "2020-01-01",
      "2018-09-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByType": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateDnsZones/{privateZoneName}/CNAME",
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
      "2026-06-01-preview",
      "2024-06-01",
      "2020-06-01",
      "2020-01-01",
      "2018-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "privateDnsZones/CNAME",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/privateDnsZones/{privateZoneName}/CNAME/{relativeRecordSetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "privateZoneName": "privateZoneName",
      "relativeRecordSetName": "name",
    },
    "knownApiVersions": [
      "2026-06-01-preview",
      "2024-06-01",
      "2020-06-01",
      "2020-01-01",
      "2018-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ARecordInput = z.object({
  "ipv4Address": z.string().describe("The IPv4 address of this A record.")
    .nullish(),
});

const AaaaRecordInput = z.object({
  "ipv6Address": z.string().describe("The IPv6 address of this AAAA record.")
    .nullish(),
});

const CnameRecordInput = z.object({
  "cname": z.string().describe("The canonical name for this CNAME record.")
    .nullish(),
});

const MxRecordInput = z.object({
  "preference": z.number().int().describe(
    "The preference value for this MX record.",
  ).nullish(),
  "exchange": z.string().describe(
    "The domain name of the mail host for this MX record.",
  ).nullish(),
});

const PtrRecordInput = z.object({
  "ptrdname": z.string().describe(
    "The PTR target domain name for this PTR record.",
  ).nullish(),
});

const SoaRecordInput = z.object({
  "host": z.string().describe(
    "The domain name of the authoritative name server for this SOA record.",
  ).nullish(),
  "email": z.string().describe("The email contact for this SOA record.")
    .nullish(),
  "serialNumber": z.number().int().describe(
    "The serial number for this SOA record.",
  ).nullish(),
  "refreshTime": z.number().int().describe(
    "The refresh value for this SOA record.",
  ).nullish(),
  "retryTime": z.number().int().describe("The retry time for this SOA record.")
    .nullish(),
  "expireTime": z.number().int().describe(
    "The expire time for this SOA record.",
  ).nullish(),
  "minimumTtl": z.number().int().describe(
    "The minimum value for this SOA record. By convention this is used to determine the negative caching duration.",
  ).nullish(),
});

const SrvRecordInput = z.object({
  "priority": z.number().int().describe(
    "The priority value for this SRV record.",
  ).nullish(),
  "weight": z.number().int().describe("The weight value for this SRV record.")
    .nullish(),
  "port": z.number().int().describe("The port value for this SRV record.")
    .nullish(),
  "target": z.string().describe("The target domain name for this SRV record.")
    .nullish(),
});

const TxtRecordInput = z.object({
  "value": z.array(z.string()).describe("The text value of this TXT record.")
    .nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const RecordSetPropertiesInput = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "The metadata attached to the record set.",
  ).nullish(),
  "ttl": z.number().int().describe(
    "The TTL (time-to-live) of the records in the record set.",
  ).nullish(),
  "aRecords": z.array(ARecordInput).describe(
    "The list of A records in the record set.",
  ).nullish(),
  "aaaaRecords": z.array(AaaaRecordInput).describe(
    "The list of AAAA records in the record set.",
  ).nullish(),
  "cnameRecord": CnameRecordInput.describe(
    "The CNAME record in the record set.",
  ).nullish(),
  "mxRecords": z.array(MxRecordInput).describe(
    "The list of MX records in the record set.",
  ).nullish(),
  "ptrRecords": z.array(PtrRecordInput).describe(
    "The list of PTR records in the record set.",
  ).nullish(),
  "soaRecord": SoaRecordInput.describe("The SOA record in the record set.")
    .nullish(),
  "srvRecords": z.array(SrvRecordInput).describe(
    "The list of SRV records in the record set.",
  ).nullish(),
  "txtRecords": z.array(TxtRecordInput).describe(
    "The list of TXT records in the record set.",
  ).nullish(),
  "trafficManagementProfile": SubResourceInput.describe(
    "A reference to an azure private traffic manager profile resource from where the record set value is taken. Cannot be combined with aRecords, aaaaRecords, or cnameRecord.",
  ).nullish(),
});

const ARecordCreate: z.ZodType = z.object({
  "ipv4Address": z.string().nullish(),
});

const AaaaRecordCreate: z.ZodType = z.object({
  "ipv6Address": z.string().nullish(),
});

const CnameRecordCreate: z.ZodType = z.object({
  "cname": z.string().nullish(),
});

const MxRecordCreate: z.ZodType = z.object({
  "preference": z.number().int().nullish(),
  "exchange": z.string().nullish(),
});

const PtrRecordCreate: z.ZodType = z.object({
  "ptrdname": z.string().nullish(),
});

const SoaRecordCreate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "email": z.string().nullish(),
  "serialNumber": z.number().int().nullish(),
  "refreshTime": z.number().int().nullish(),
  "retryTime": z.number().int().nullish(),
  "expireTime": z.number().int().nullish(),
  "minimumTtl": z.number().int().nullish(),
});

const SrvRecordCreate: z.ZodType = z.object({
  "priority": z.number().int().nullish(),
  "weight": z.number().int().nullish(),
  "port": z.number().int().nullish(),
  "target": z.string().nullish(),
});

const TxtRecordCreate: z.ZodType = z.object({
  "value": z.array(z.string()).nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const RecordSetPropertiesCreate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "ttl": z.number().int().nullish(),
  "aRecords": z.array(ARecordCreate).nullish(),
  "aaaaRecords": z.array(AaaaRecordCreate).nullish(),
  "cnameRecord": CnameRecordCreate.nullish(),
  "mxRecords": z.array(MxRecordCreate).nullish(),
  "ptrRecords": z.array(PtrRecordCreate).nullish(),
  "soaRecord": SoaRecordCreate.nullish(),
  "srvRecords": z.array(SrvRecordCreate).nullish(),
  "txtRecords": z.array(TxtRecordCreate).nullish(),
  "trafficManagementProfile": SubResourceCreate.nullish(),
});

const ARecordUpdate: z.ZodType = z.object({
  "ipv4Address": z.string().nullish(),
});

const AaaaRecordUpdate: z.ZodType = z.object({
  "ipv6Address": z.string().nullish(),
});

const CnameRecordUpdate: z.ZodType = z.object({
  "cname": z.string().nullish(),
});

const MxRecordUpdate: z.ZodType = z.object({
  "preference": z.number().int().nullish(),
  "exchange": z.string().nullish(),
});

const PtrRecordUpdate: z.ZodType = z.object({
  "ptrdname": z.string().nullish(),
});

const SoaRecordUpdate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "email": z.string().nullish(),
  "serialNumber": z.number().int().nullish(),
  "refreshTime": z.number().int().nullish(),
  "retryTime": z.number().int().nullish(),
  "expireTime": z.number().int().nullish(),
  "minimumTtl": z.number().int().nullish(),
});

const SrvRecordUpdate: z.ZodType = z.object({
  "priority": z.number().int().nullish(),
  "weight": z.number().int().nullish(),
  "port": z.number().int().nullish(),
  "target": z.string().nullish(),
});

const TxtRecordUpdate: z.ZodType = z.object({
  "value": z.array(z.string()).nullish(),
});

const SubResourceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const RecordSetPropertiesUpdate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "ttl": z.number().int().nullish(),
  "aRecords": z.array(ARecordUpdate).nullish(),
  "aaaaRecords": z.array(AaaaRecordUpdate).nullish(),
  "cnameRecord": CnameRecordUpdate.nullish(),
  "mxRecords": z.array(MxRecordUpdate).nullish(),
  "ptrRecords": z.array(PtrRecordUpdate).nullish(),
  "soaRecord": SoaRecordUpdate.nullish(),
  "srvRecords": z.array(SrvRecordUpdate).nullish(),
  "txtRecords": z.array(TxtRecordUpdate).nullish(),
  "trafficManagementProfile": SubResourceUpdate.nullish(),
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

const ARecord = z.looseObject({
  "ipv4Address": z.string().describe("The IPv4 address of this A record.")
    .nullish(),
});

const AaaaRecord = z.looseObject({
  "ipv6Address": z.string().describe("The IPv6 address of this AAAA record.")
    .nullish(),
});

const CnameRecord = z.looseObject({
  "cname": z.string().describe("The canonical name for this CNAME record.")
    .nullish(),
});

const MxRecord = z.looseObject({
  "preference": z.number().int().describe(
    "The preference value for this MX record.",
  ).nullish(),
  "exchange": z.string().describe(
    "The domain name of the mail host for this MX record.",
  ).nullish(),
});

const PtrRecord = z.looseObject({
  "ptrdname": z.string().describe(
    "The PTR target domain name for this PTR record.",
  ).nullish(),
});

const SoaRecord = z.looseObject({
  "host": z.string().describe(
    "The domain name of the authoritative name server for this SOA record.",
  ).nullish(),
  "email": z.string().describe("The email contact for this SOA record.")
    .nullish(),
  "serialNumber": z.number().int().describe(
    "The serial number for this SOA record.",
  ).nullish(),
  "refreshTime": z.number().int().describe(
    "The refresh value for this SOA record.",
  ).nullish(),
  "retryTime": z.number().int().describe("The retry time for this SOA record.")
    .nullish(),
  "expireTime": z.number().int().describe(
    "The expire time for this SOA record.",
  ).nullish(),
  "minimumTtl": z.number().int().describe(
    "The minimum value for this SOA record. By convention this is used to determine the negative caching duration.",
  ).nullish(),
});

const SrvRecord = z.looseObject({
  "priority": z.number().int().describe(
    "The priority value for this SRV record.",
  ).nullish(),
  "weight": z.number().int().describe("The weight value for this SRV record.")
    .nullish(),
  "port": z.number().int().describe("The port value for this SRV record.")
    .nullish(),
  "target": z.string().describe("The target domain name for this SRV record.")
    .nullish(),
});

const TxtRecord = z.looseObject({
  "value": z.array(z.string()).describe("The text value of this TXT record.")
    .nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const RecordSetProperties = z.looseObject({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "The metadata attached to the record set.",
  ).nullish(),
  "ttl": z.number().int().describe(
    "The TTL (time-to-live) of the records in the record set.",
  ).nullish(),
  "fqdn": z.string().describe("Fully qualified domain name of the record set.")
    .nullish(),
  "isAutoRegistered": z.boolean().describe(
    "Is the record set auto-registered in the Private DNS zone through a virtual network link?",
  ).nullish(),
  "aRecords": z.array(ARecord).describe(
    "The list of A records in the record set.",
  ).nullish(),
  "aaaaRecords": z.array(AaaaRecord).describe(
    "The list of AAAA records in the record set.",
  ).nullish(),
  "cnameRecord": CnameRecord.describe("The CNAME record in the record set.")
    .nullish(),
  "mxRecords": z.array(MxRecord).describe(
    "The list of MX records in the record set.",
  ).nullish(),
  "ptrRecords": z.array(PtrRecord).describe(
    "The list of PTR records in the record set.",
  ).nullish(),
  "soaRecord": SoaRecord.describe("The SOA record in the record set.")
    .nullish(),
  "srvRecords": z.array(SrvRecord).describe(
    "The list of SRV records in the record set.",
  ).nullish(),
  "txtRecords": z.array(TxtRecord).describe(
    "The list of TXT records in the record set.",
  ).nullish(),
  "trafficManagementProfile": SubResource.describe(
    "A reference to an azure private traffic manager profile resource from where the record set value is taken. Cannot be combined with aRecords, aaaaRecords, or cnameRecord.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the record set. This is a read-only property and any attempt to set this value will be ignored.",
  ).nullish(),
});

const RecordSet = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RecordSetProperties.describe(
    "The properties of the record set.",
  ).nullish(),
  "etag": z.string().describe("The ETag of the record set.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RecordSetPropertiesCreate.nullish(),
  "etag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": RecordSetPropertiesUpdate.nullish(),
  "etag": z.string().nullish(),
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
  "privateZoneName": z.string().describe("Path parameter privateZoneName.")
    .optional(),
  "name": z.string().describe(
    "Name of the private-dns-zone-cname-record-set (path parameter relativeRecordSetName).",
  ).optional(),
  "properties": RecordSetPropertiesInput.describe(
    "The properties of the record set.",
  ).nullish(),
  "etag": z.string().describe("The ETag of the record set.").nullish(),
});

/** Swamp extension model for Microsoft.Network/privateDnsZones/CNAME. Registered at `@swamp/azure/network-dns/private-dns-zone-cname-record-set`. */
export const model = {
  type: "@swamp/azure/network-dns/private-dns-zone-cname-record-set",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Network/privateDnsZones/CNAME as last read from Azure",
      schema: RecordSet,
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
        "A private-dns-zone-cname-record-set found by list, named from its ARM ID",
      schema: RecordSet,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the private-dns-zone-cname-record-set, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the record set. Omit this value to always overwrite the current record set. Specify the last-seen ETag value to prevent accidentally overwriting any concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing record set. Other values will be ignored.",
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
      description: "Gets a record set.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-dns-zone-cname-record-set is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a record set within a Private DNS zone.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the record set. Omit this value to always overwrite the current record set. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a record set from a Private DNS zone. This operation cannot be undone.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the record set. Omit this value to always delete the current record set. Specify the last-seen ETag value to prevent accidentally deleting any concurrent changes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List private-dns-zone-cname-record-set resources; each is stored as an item named from its ARM ID. Operations: listByType.",
      arguments: z.object({
        listOperation: z.enum(["listByType"]).default("listByType")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of record sets to return. If not specified, returns up to 100 record sets.",
        ).optional(),
        "$recordsetnamesuffix": z.string().describe(
          'The suffix label of the record set name to be used to filter the record set enumeration. If this parameter is specified, the returned enumeration will only contain records that end with ".<recordsetnamesuffix>".',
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
