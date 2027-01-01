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

// Auto-generated extension model for @swamp/azure/network-dns/dns-zone-cname-record-set
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/dnsZones/CNAME.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones/{zoneName}/CNAME/{relativeRecordSetName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones/{zoneName}/CNAME/{relativeRecordSetName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones/{zoneName}/CNAME/{relativeRecordSetName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones/{zoneName}/CNAME/{relativeRecordSetName}",
    "lro": false,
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
  "list:listByType": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones/{zoneName}/CNAME",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "dnsZones/CNAME",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsZones/{zoneName}/CNAME/{relativeRecordSetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "zoneName": "zoneName",
      "relativeRecordSetName": "name",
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
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SubResourceInput = z.object({
  "id": z.string().describe("Resource Id.").nullish(),
});

const ARecordInput = z.object({
  "ipv4Address": z.string().describe("The IPv4 address of this A record.")
    .nullish(),
});

const AaaaRecordInput = z.object({
  "ipv6Address": z.string().describe("The IPv6 address of this AAAA record.")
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

const NsRecordInput = z.object({
  "nsdname": z.string().describe("The name server name for this NS record.")
    .nullish(),
});

const PtrRecordInput = z.object({
  "ptrdname": z.string().describe(
    "The PTR target domain name for this PTR record.",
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

const CnameRecordInput = z.object({
  "cname": z.string().describe("The canonical name for this CNAME record.")
    .nullish(),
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
  "minimumTTL": z.number().int().describe(
    "The minimum value for this SOA record. By convention this is used to determine the negative caching duration.",
  ).nullish(),
});

const CaaRecordInput = z.object({
  "flags": z.number().int().describe(
    "The flags for this CAA record as an integer between 0 and 255.",
  ).nullish(),
  "tag": z.string().describe("The tag for this CAA record.").nullish(),
  "value": z.string().describe("The value for this CAA record.").nullish(),
});

const DigestInput = z.object({
  "algorithmType": z.number().int().describe(
    "The digest algorithm type represents the standard digest algorithm number used to construct the digest. See: https://www.iana.org/assignments/ds-rr-types/ds-rr-types.xhtml",
  ).nullish(),
  "value": z.string().describe(
    "The digest value is a cryptographic hash value of the referenced DNSKEY Resource Record.",
  ).nullish(),
});

const DsRecordInput = z.object({
  "keyTag": z.number().int().describe(
    "The key tag value is used to determine which DNSKEY Resource Record is used for signature verification.",
  ).nullish(),
  "algorithm": z.number().int().describe(
    "The security algorithm type represents the standard security algorithm number of the DNSKEY Resource Record. See: https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xhtml",
  ).nullish(),
  "digest": DigestInput.describe("The digest entity.").nullish(),
});

const TlsaRecordInput = z.object({
  "usage": z.number().int().describe(
    "The usage specifies the provided association that will be used to match the certificate presented in the TLS handshake.",
  ).nullish(),
  "selector": z.number().int().describe(
    "The selector specifies which part of the TLS certificate presented by the server will be matched against the association data.",
  ).nullish(),
  "matchingType": z.number().int().describe(
    "The matching type specifies how the certificate association is presented.",
  ).nullish(),
  "certAssociationData": z.string().describe(
    "This specifies the certificate association data to be matched.",
  ).nullish(),
});

const NaptrRecordInput = z.object({
  "order": z.number().int().describe(
    "The order in which the NAPTR records MUST be processed in order to accurately represent the ordered list of rules. The ordering is from lowest to highest. Valid values: 0-65535.",
  ).nullish(),
  "preference": z.number().int().describe(
    "The preference specifies the order in which NAPTR records with equal 'order' values should be processed, low numbers being processed before high numbers. Valid values: 0-65535.",
  ).nullish(),
  "flags": z.string().describe(
    'The flags specific to DDDS applications. Values currently defined in RFC 3404 are uppercase and lowercase letters "A", "P", "S", and "U", and the empty string, "". Enclose Flags in quotation marks.',
  ).nullish(),
  "services": z.string().describe(
    "The services specific to DDDS applications. Enclose Services in quotation marks.",
  ).nullish(),
  "regexp": z.string().describe(
    "The regular expression that the DDDS application uses to convert an input value into an output value. For example: an IP phone system might use a regular expression to convert a phone number that is entered by a user into a SIP URI. Enclose the regular expression in quotation marks. Specify either a value for 'regexp' or a value for 'replacement'.",
  ).nullish(),
  "replacement": z.string().describe(
    "The replacement is a fully qualified domain name (FQDN) of the next domain name that you want the DDDS application to submit a DNS query for. The DDDS application replaces the input value with the value specified for replacement. Specify either a value for 'regexp' or a value for 'replacement'. If you specify a value for 'regexp', specify a dot (.) for 'replacement'.",
  ).nullish(),
});

const RecordSetPropertiesInput = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "The metadata attached to the record set.",
  ).nullish(),
  "TTL": z.number().int().describe(
    "The TTL (time-to-live) of the records in the record set.",
  ).nullish(),
  "targetResource": SubResourceInput.describe(
    "A reference to an azure resource from where the dns resource value is taken.",
  ).nullish(),
  "trafficManagementProfile": SubResourceInput.describe(
    "A reference to an azure traffic manager profile resource from where the dns resource value is taken.",
  ).nullish(),
  "ARecords": z.array(ARecordInput).describe(
    "The list of A records in the record set.",
  ).nullish(),
  "AAAARecords": z.array(AaaaRecordInput).describe(
    "The list of AAAA records in the record set.",
  ).nullish(),
  "MXRecords": z.array(MxRecordInput).describe(
    "The list of MX records in the record set.",
  ).nullish(),
  "NSRecords": z.array(NsRecordInput).describe(
    "The list of NS records in the record set.",
  ).nullish(),
  "PTRRecords": z.array(PtrRecordInput).describe(
    "The list of PTR records in the record set.",
  ).nullish(),
  "SRVRecords": z.array(SrvRecordInput).describe(
    "The list of SRV records in the record set.",
  ).nullish(),
  "TXTRecords": z.array(TxtRecordInput).describe(
    "The list of TXT records in the record set.",
  ).nullish(),
  "CNAMERecord": CnameRecordInput.describe(
    "The CNAME record in the  record set.",
  ).nullish(),
  "SOARecord": SoaRecordInput.describe("The SOA record in the record set.")
    .nullish(),
  "caaRecords": z.array(CaaRecordInput).describe(
    "The list of CAA records in the record set.",
  ).nullish(),
  "DSRecords": z.array(DsRecordInput).describe(
    "The list of DS records in the record set.",
  ).nullish(),
  "TLSARecords": z.array(TlsaRecordInput).describe(
    "The list of TLSA records in the record set.",
  ).nullish(),
  "NAPTRRecords": z.array(NaptrRecordInput).describe(
    "The list of NAPTR records in the record set.",
  ).nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ARecordCreate: z.ZodType = z.object({
  "ipv4Address": z.string().nullish(),
});

const AaaaRecordCreate: z.ZodType = z.object({
  "ipv6Address": z.string().nullish(),
});

const MxRecordCreate: z.ZodType = z.object({
  "preference": z.number().int().nullish(),
  "exchange": z.string().nullish(),
});

const NsRecordCreate: z.ZodType = z.object({
  "nsdname": z.string().nullish(),
});

const PtrRecordCreate: z.ZodType = z.object({
  "ptrdname": z.string().nullish(),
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

const CnameRecordCreate: z.ZodType = z.object({
  "cname": z.string().nullish(),
});

const SoaRecordCreate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "email": z.string().nullish(),
  "serialNumber": z.number().int().nullish(),
  "refreshTime": z.number().int().nullish(),
  "retryTime": z.number().int().nullish(),
  "expireTime": z.number().int().nullish(),
  "minimumTTL": z.number().int().nullish(),
});

const CaaRecordCreate: z.ZodType = z.object({
  "flags": z.number().int().nullish(),
  "tag": z.string().nullish(),
  "value": z.string().nullish(),
});

const DigestCreate: z.ZodType = z.object({
  "algorithmType": z.number().int().nullish(),
  "value": z.string().nullish(),
});

const DsRecordCreate: z.ZodType = z.object({
  "keyTag": z.number().int().nullish(),
  "algorithm": z.number().int().nullish(),
  "digest": DigestCreate.nullish(),
});

const TlsaRecordCreate: z.ZodType = z.object({
  "usage": z.number().int().nullish(),
  "selector": z.number().int().nullish(),
  "matchingType": z.number().int().nullish(),
  "certAssociationData": z.string().nullish(),
});

const NaptrRecordCreate: z.ZodType = z.object({
  "order": z.number().int().nullish(),
  "preference": z.number().int().nullish(),
  "flags": z.string().nullish(),
  "services": z.string().nullish(),
  "regexp": z.string().nullish(),
  "replacement": z.string().nullish(),
});

const RecordSetPropertiesCreate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "TTL": z.number().int().nullish(),
  "targetResource": SubResourceCreate.nullish(),
  "trafficManagementProfile": SubResourceCreate.nullish(),
  "ARecords": z.array(ARecordCreate).nullish(),
  "AAAARecords": z.array(AaaaRecordCreate).nullish(),
  "MXRecords": z.array(MxRecordCreate).nullish(),
  "NSRecords": z.array(NsRecordCreate).nullish(),
  "PTRRecords": z.array(PtrRecordCreate).nullish(),
  "SRVRecords": z.array(SrvRecordCreate).nullish(),
  "TXTRecords": z.array(TxtRecordCreate).nullish(),
  "CNAMERecord": CnameRecordCreate.nullish(),
  "SOARecord": SoaRecordCreate.nullish(),
  "caaRecords": z.array(CaaRecordCreate).nullish(),
  "DSRecords": z.array(DsRecordCreate).nullish(),
  "TLSARecords": z.array(TlsaRecordCreate).nullish(),
  "NAPTRRecords": z.array(NaptrRecordCreate).nullish(),
});

const SubResourceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ARecordUpdate: z.ZodType = z.object({
  "ipv4Address": z.string().nullish(),
});

const AaaaRecordUpdate: z.ZodType = z.object({
  "ipv6Address": z.string().nullish(),
});

const MxRecordUpdate: z.ZodType = z.object({
  "preference": z.number().int().nullish(),
  "exchange": z.string().nullish(),
});

const NsRecordUpdate: z.ZodType = z.object({
  "nsdname": z.string().nullish(),
});

const PtrRecordUpdate: z.ZodType = z.object({
  "ptrdname": z.string().nullish(),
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

const CnameRecordUpdate: z.ZodType = z.object({
  "cname": z.string().nullish(),
});

const SoaRecordUpdate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "email": z.string().nullish(),
  "serialNumber": z.number().int().nullish(),
  "refreshTime": z.number().int().nullish(),
  "retryTime": z.number().int().nullish(),
  "expireTime": z.number().int().nullish(),
  "minimumTTL": z.number().int().nullish(),
});

const CaaRecordUpdate: z.ZodType = z.object({
  "flags": z.number().int().nullish(),
  "tag": z.string().nullish(),
  "value": z.string().nullish(),
});

const DigestUpdate: z.ZodType = z.object({
  "algorithmType": z.number().int().nullish(),
  "value": z.string().nullish(),
});

const DsRecordUpdate: z.ZodType = z.object({
  "keyTag": z.number().int().nullish(),
  "algorithm": z.number().int().nullish(),
  "digest": DigestUpdate.nullish(),
});

const TlsaRecordUpdate: z.ZodType = z.object({
  "usage": z.number().int().nullish(),
  "selector": z.number().int().nullish(),
  "matchingType": z.number().int().nullish(),
  "certAssociationData": z.string().nullish(),
});

const NaptrRecordUpdate: z.ZodType = z.object({
  "order": z.number().int().nullish(),
  "preference": z.number().int().nullish(),
  "flags": z.string().nullish(),
  "services": z.string().nullish(),
  "regexp": z.string().nullish(),
  "replacement": z.string().nullish(),
});

const RecordSetPropertiesUpdate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "TTL": z.number().int().nullish(),
  "targetResource": SubResourceUpdate.nullish(),
  "trafficManagementProfile": SubResourceUpdate.nullish(),
  "ARecords": z.array(ARecordUpdate).nullish(),
  "AAAARecords": z.array(AaaaRecordUpdate).nullish(),
  "MXRecords": z.array(MxRecordUpdate).nullish(),
  "NSRecords": z.array(NsRecordUpdate).nullish(),
  "PTRRecords": z.array(PtrRecordUpdate).nullish(),
  "SRVRecords": z.array(SrvRecordUpdate).nullish(),
  "TXTRecords": z.array(TxtRecordUpdate).nullish(),
  "CNAMERecord": CnameRecordUpdate.nullish(),
  "SOARecord": SoaRecordUpdate.nullish(),
  "caaRecords": z.array(CaaRecordUpdate).nullish(),
  "DSRecords": z.array(DsRecordUpdate).nullish(),
  "TLSARecords": z.array(TlsaRecordUpdate).nullish(),
  "NAPTRRecords": z.array(NaptrRecordUpdate).nullish(),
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

const ARecord = z.looseObject({
  "ipv4Address": z.string().describe("The IPv4 address of this A record.")
    .nullish(),
});

const AaaaRecord = z.looseObject({
  "ipv6Address": z.string().describe("The IPv6 address of this AAAA record.")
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

const NsRecord = z.looseObject({
  "nsdname": z.string().describe("The name server name for this NS record.")
    .nullish(),
});

const PtrRecord = z.looseObject({
  "ptrdname": z.string().describe(
    "The PTR target domain name for this PTR record.",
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

const CnameRecord = z.looseObject({
  "cname": z.string().describe("The canonical name for this CNAME record.")
    .nullish(),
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
  "minimumTTL": z.number().int().describe(
    "The minimum value for this SOA record. By convention this is used to determine the negative caching duration.",
  ).nullish(),
});

const CaaRecord = z.looseObject({
  "flags": z.number().int().describe(
    "The flags for this CAA record as an integer between 0 and 255.",
  ).nullish(),
  "tag": z.string().describe("The tag for this CAA record.").nullish(),
  "value": z.string().describe("The value for this CAA record.").nullish(),
});

const Digest = z.looseObject({
  "algorithmType": z.number().int().describe(
    "The digest algorithm type represents the standard digest algorithm number used to construct the digest. See: https://www.iana.org/assignments/ds-rr-types/ds-rr-types.xhtml",
  ).nullish(),
  "value": z.string().describe(
    "The digest value is a cryptographic hash value of the referenced DNSKEY Resource Record.",
  ).nullish(),
});

const DsRecord = z.looseObject({
  "keyTag": z.number().int().describe(
    "The key tag value is used to determine which DNSKEY Resource Record is used for signature verification.",
  ).nullish(),
  "algorithm": z.number().int().describe(
    "The security algorithm type represents the standard security algorithm number of the DNSKEY Resource Record. See: https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xhtml",
  ).nullish(),
  "digest": Digest.describe("The digest entity.").nullish(),
});

const TlsaRecord = z.looseObject({
  "usage": z.number().int().describe(
    "The usage specifies the provided association that will be used to match the certificate presented in the TLS handshake.",
  ).nullish(),
  "selector": z.number().int().describe(
    "The selector specifies which part of the TLS certificate presented by the server will be matched against the association data.",
  ).nullish(),
  "matchingType": z.number().int().describe(
    "The matching type specifies how the certificate association is presented.",
  ).nullish(),
  "certAssociationData": z.string().describe(
    "This specifies the certificate association data to be matched.",
  ).nullish(),
});

const NaptrRecord = z.looseObject({
  "order": z.number().int().describe(
    "The order in which the NAPTR records MUST be processed in order to accurately represent the ordered list of rules. The ordering is from lowest to highest. Valid values: 0-65535.",
  ).nullish(),
  "preference": z.number().int().describe(
    "The preference specifies the order in which NAPTR records with equal 'order' values should be processed, low numbers being processed before high numbers. Valid values: 0-65535.",
  ).nullish(),
  "flags": z.string().describe(
    'The flags specific to DDDS applications. Values currently defined in RFC 3404 are uppercase and lowercase letters "A", "P", "S", and "U", and the empty string, "". Enclose Flags in quotation marks.',
  ).nullish(),
  "services": z.string().describe(
    "The services specific to DDDS applications. Enclose Services in quotation marks.",
  ).nullish(),
  "regexp": z.string().describe(
    "The regular expression that the DDDS application uses to convert an input value into an output value. For example: an IP phone system might use a regular expression to convert a phone number that is entered by a user into a SIP URI. Enclose the regular expression in quotation marks. Specify either a value for 'regexp' or a value for 'replacement'.",
  ).nullish(),
  "replacement": z.string().describe(
    "The replacement is a fully qualified domain name (FQDN) of the next domain name that you want the DDDS application to submit a DNS query for. The DDDS application replaces the input value with the value specified for replacement. Specify either a value for 'regexp' or a value for 'replacement'. If you specify a value for 'regexp', specify a dot (.) for 'replacement'.",
  ).nullish(),
});

const RecordSetProperties = z.looseObject({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "The metadata attached to the record set.",
  ).nullish(),
  "TTL": z.number().int().describe(
    "The TTL (time-to-live) of the records in the record set.",
  ).nullish(),
  "fqdn": z.string().describe("Fully qualified domain name of the record set.")
    .nullish(),
  "provisioningState": z.string().describe(
    "provisioning State of the record set.",
  ).nullish(),
  "targetResource": SubResource.describe(
    "A reference to an azure resource from where the dns resource value is taken.",
  ).nullish(),
  "trafficManagementProfile": SubResource.describe(
    "A reference to an azure traffic manager profile resource from where the dns resource value is taken.",
  ).nullish(),
  "ARecords": z.array(ARecord).describe(
    "The list of A records in the record set.",
  ).nullish(),
  "AAAARecords": z.array(AaaaRecord).describe(
    "The list of AAAA records in the record set.",
  ).nullish(),
  "MXRecords": z.array(MxRecord).describe(
    "The list of MX records in the record set.",
  ).nullish(),
  "NSRecords": z.array(NsRecord).describe(
    "The list of NS records in the record set.",
  ).nullish(),
  "PTRRecords": z.array(PtrRecord).describe(
    "The list of PTR records in the record set.",
  ).nullish(),
  "SRVRecords": z.array(SrvRecord).describe(
    "The list of SRV records in the record set.",
  ).nullish(),
  "TXTRecords": z.array(TxtRecord).describe(
    "The list of TXT records in the record set.",
  ).nullish(),
  "CNAMERecord": CnameRecord.describe("The CNAME record in the  record set.")
    .nullish(),
  "SOARecord": SoaRecord.describe("The SOA record in the record set.")
    .nullish(),
  "caaRecords": z.array(CaaRecord).describe(
    "The list of CAA records in the record set.",
  ).nullish(),
  "DSRecords": z.array(DsRecord).describe(
    "The list of DS records in the record set.",
  ).nullish(),
  "TLSARecords": z.array(TlsaRecord).describe(
    "The list of TLSA records in the record set.",
  ).nullish(),
  "NAPTRRecords": z.array(NaptrRecord).describe(
    "The list of NAPTR records in the record set.",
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
  "etag": z.string().describe("The etag of the record set.").nullish(),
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
  "zoneName": z.string().describe("Path parameter zoneName.").optional(),
  "name": z.string().describe(
    "Name of the dns-zone-cname-record-set (path parameter relativeRecordSetName).",
  ).optional(),
  "properties": RecordSetPropertiesInput.describe(
    "The properties of the record set.",
  ).nullish(),
  "etag": z.string().describe("The etag of the record set.").nullish(),
});

/** Swamp extension model for Microsoft.Network/dnsZones/CNAME. Registered at `@swamp/azure/network-dns/dns-zone-cname-record-set`. */
export const model = {
  type: "@swamp/azure/network-dns/dns-zone-cname-record-set",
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
      description: "Microsoft.Network/dnsZones/CNAME as last read from Azure",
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
        "A dns-zone-cname-record-set found by list, named from its ARM ID",
      schema: RecordSet,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the dns-zone-cname-record-set, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The etag of the record set. Omit this value to always overwrite the current record set. Specify the last-seen etag value to prevent accidentally overwriting any concurrent changes.",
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
        "Refresh stored state from Azure; records notFound when the dns-zone-cname-record-set is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a record set within a DNS zone.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The etag of the record set. Omit this value to always overwrite the current record set. Specify the last-seen etag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a record set from a DNS zone. This operation cannot be undone. Record sets of type SOA cannot be deleted (they are deleted when the DNS zone is deleted).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The etag of the record set. Omit this value to always delete the current record set. Specify the last-seen etag value to prevent accidentally deleting any concurrent changes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List dns-zone-cname-record-set resources; each is stored as an item named from its ARM ID. Operations: listByType.",
      arguments: z.object({
        listOperation: z.enum(["listByType"]).default("listByType")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of record sets to return. If not specified, returns up to 100 record sets.",
        ).optional(),
        "$recordsetnamesuffix": z.string().describe(
          "The suffix label of the record set name that has to be used to filter the record set enumerations. If this parameter is specified, Enumeration will return only records that end with .<recordSetNameSuffix>",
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
