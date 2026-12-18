// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/oracle-database/network-anchor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Oracle.Database/networkAnchors.
 *
 * Network Anchor resource model.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/networkAnchors/{networkAnchorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/networkAnchors/{networkAnchorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/networkAnchors/{networkAnchorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/networkAnchors/{networkAnchorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/networkAnchors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/networkAnchors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Oracle.Database",
    "resourceType": "networkAnchors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/networkAnchors/{networkAnchorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkAnchorName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.isOracleToAzureDnsZoneSyncEnabled",
        "2025-09-01",
        null,
      ],
      [
        "properties.isOracleDnsListeningEndpointEnabled",
        "2025-09-01",
        null,
      ],
      [
        "properties.isOracleDnsForwardingEndpointEnabled",
        "2025-09-01",
        null,
      ],
      [
        "properties.dnsForwardingRules",
        "2025-09-01",
        null,
      ],
      [
        "properties.dnsListeningEndpointAllowedCidrs",
        "2025-09-01",
        null,
      ],
      [
        "properties.proximityPlacementGroup",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DnsForwardingRuleInput = z.object({
  "domainNames": z.string().describe(
    "Comma-separated domain names Set at create; cannot change.",
  ),
  "forwardingIpAddress": z.string().describe(
    "Forwarding ip address Set at create; cannot change.",
  ),
});

const ProximityPlacementGroupInput = z.object({
  "proximityPlacementGroupId": z.string().describe(
    "Proximity placement group ID Set at create; cannot change.",
  ),
  "proximityAnchorId": z.string().describe(
    "Proximity Anchor ID Set at create; cannot change.",
  ).nullish(),
  "entityTypeIntendedToUse": z.string().describe(
    "Entity type intended to use the proximity placement group Known values: CloudExadataInfrastructure, OtherProducts. Set at create; cannot change.",
  ),
});

const NetworkAnchorPropertiesInput = z.object({
  "resourceAnchorId": z.string().describe(
    "Corresponding resource anchor Azure ID Set at create; cannot change.",
  ),
  "subnetId": z.string().describe(
    "Client subnet Set at create; cannot change.",
  ),
  "ociVcnDnsLabel": z.string().describe(
    "OCI DNS label. This is optional if DNS config is provided. Set at create; cannot change.",
  ).nullish(),
  "ociBackupCidrBlock": z.string().describe("OCI backup subnet cidr block.")
    .nullish(),
  "isOracleToAzureDnsZoneSyncEnabled": z.boolean().describe(
    "Indicates whether DNS zone sync from OCI to Azure is enabled",
  ).nullish(),
  "isOracleDnsListeningEndpointEnabled": z.boolean().describe(
    "Indicates whether the Oracle DNS listening endpoint is enabled",
  ).nullish(),
  "isOracleDnsForwardingEndpointEnabled": z.boolean().describe(
    "Indicates whether the Oracle DNS forwarding endpoint is enabled",
  ).nullish(),
  "dnsForwardingRules": z.array(DnsForwardingRuleInput).describe(
    "DNS forwarding rules Set at create; cannot change.",
  ).nullish(),
  "dnsListeningEndpointAllowedCidrs": z.string().describe(
    "Comma-separated list of CIDRs that are allowed to send requests to the DNS listening endpoint Set at create; cannot change.",
  ).nullish(),
  "proximityPlacementGroup": ProximityPlacementGroupInput.describe(
    "Proximity placement group settings Set at create; cannot change.",
  ).nullish(),
});

const DnsForwardingRuleCreate: z.ZodType = z.object({
  "domainNames": z.string().nullish(),
  "forwardingIpAddress": z.string().nullish(),
});

const ProximityPlacementGroupCreate: z.ZodType = z.object({
  "proximityPlacementGroupId": z.string().nullish(),
  "proximityAnchorId": z.string().nullish(),
  "entityTypeIntendedToUse": z.string().nullish(),
});

const NetworkAnchorPropertiesCreate: z.ZodType = z.object({
  "resourceAnchorId": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "ociVcnDnsLabel": z.string().nullish(),
  "ociBackupCidrBlock": z.string().nullish(),
  "isOracleToAzureDnsZoneSyncEnabled": z.boolean().nullish(),
  "isOracleDnsListeningEndpointEnabled": z.boolean().nullish(),
  "isOracleDnsForwardingEndpointEnabled": z.boolean().nullish(),
  "dnsForwardingRules": z.array(DnsForwardingRuleCreate).nullish(),
  "dnsListeningEndpointAllowedCidrs": z.string().nullish(),
  "proximityPlacementGroup": ProximityPlacementGroupCreate.nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "ociBackupCidrBlock": z.string().nullish(),
  "isOracleToAzureDnsZoneSyncEnabled": z.boolean().nullish(),
  "isOracleDnsListeningEndpointEnabled": z.boolean().nullish(),
  "isOracleDnsForwardingEndpointEnabled": z.boolean().nullish(),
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

const DnsForwardingRule = z.looseObject({
  "domainNames": z.string().describe("Comma-separated domain names").nullish(),
  "forwardingIpAddress": z.string().describe("Forwarding ip address").nullish(),
});

const ProximityPlacementGroup = z.looseObject({
  "proximityPlacementGroupId": z.string().describe(
    "Proximity placement group ID",
  ).nullish(),
  "proximityAnchorId": z.string().describe("Proximity Anchor ID").nullish(),
  "entityTypeIntendedToUse": z.string().describe(
    "Entity type intended to use the proximity placement group",
  ).nullish(),
});

const NetworkAnchorProperties = z.looseObject({
  "resourceAnchorId": z.string().describe(
    "Corresponding resource anchor Azure ID",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.string(),
  ]).describe("NetworkAnchor provisioning state").nullish(),
  "vnetId": z.string().describe("VNET for network connectivity").nullish(),
  "subnetId": z.string().describe("Client subnet").nullish(),
  "cidrBlock": z.string().describe("Delegated Azure subnet cidr block.")
    .nullish(),
  "ociVcnId": z.string().describe("Oracle Cloud Infrastructure VCN OCID")
    .nullish(),
  "ociVcnDnsLabel": z.string().describe(
    "OCI DNS label. This is optional if DNS config is provided.",
  ).nullish(),
  "ociSubnetId": z.string().describe("Oracle Cloud Infrastructure subnet OCID")
    .nullish(),
  "ociBackupCidrBlock": z.string().describe("OCI backup subnet cidr block.")
    .nullish(),
  "isOracleToAzureDnsZoneSyncEnabled": z.boolean().describe(
    "Indicates whether DNS zone sync from OCI to Azure is enabled",
  ).nullish(),
  "isOracleDnsListeningEndpointEnabled": z.boolean().describe(
    "Indicates whether the Oracle DNS listening endpoint is enabled",
  ).nullish(),
  "isOracleDnsForwardingEndpointEnabled": z.boolean().describe(
    "Indicates whether the Oracle DNS forwarding endpoint is enabled",
  ).nullish(),
  "dnsForwardingRules": z.array(DnsForwardingRule).describe(
    "DNS forwarding rules",
  ).nullish(),
  "dnsListeningEndpointAllowedCidrs": z.string().describe(
    "Comma-separated list of CIDRs that are allowed to send requests to the DNS listening endpoint",
  ).nullish(),
  "dnsListeningEndpointIpAddress": z.string().describe(
    "DNS listening endpoint IP address",
  ).nullish(),
  "dnsForwardingEndpointIpAddress": z.string().describe(
    "DNS forwarding endpoint IP address",
  ).nullish(),
  "dnsForwardingRulesUrl": z.string().describe(
    "Deep link to OCI console DNS Forwarding rules page",
  ).nullish(),
  "dnsListeningEndpointNsgRulesUrl": z.string().describe(
    "Deep link to OCI console DNS Listening endpoint NSG rules",
  ).nullish(),
  "dnsForwardingEndpointNsgRulesUrl": z.string().describe(
    "Deep link to OCI console DNS Forwarding endpoint NSG rules",
  ).nullish(),
  "proximityPlacementGroup": ProximityPlacementGroup.describe(
    "Proximity placement group settings",
  ).nullish(),
});

const NetworkAnchor = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the NetworkAnchor").nullish(),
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
  "properties": NetworkAnchorProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NetworkAnchorPropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "zones": z.array(z.string()).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the network-anchor (path parameter networkAnchorName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "resourceAnchorId": z.string().describe(
      "Corresponding resource anchor Azure ID Set at create; cannot change.",
    ).nullish(),
    "subnetId": z.string().describe(
      "Client subnet Set at create; cannot change.",
    ).nullish(),
    "ociVcnDnsLabel": z.string().describe(
      "OCI DNS label. This is optional if DNS config is provided. Set at create; cannot change.",
    ).nullish(),
    "ociBackupCidrBlock": z.string().describe("OCI backup subnet cidr block.")
      .nullish(),
    "isOracleToAzureDnsZoneSyncEnabled": z.boolean().describe(
      "Indicates whether DNS zone sync from OCI to Azure is enabled",
    ).nullish(),
    "isOracleDnsListeningEndpointEnabled": z.boolean().describe(
      "Indicates whether the Oracle DNS listening endpoint is enabled",
    ).nullish(),
    "isOracleDnsForwardingEndpointEnabled": z.boolean().describe(
      "Indicates whether the Oracle DNS forwarding endpoint is enabled",
    ).nullish(),
    "dnsForwardingRules": z.array(DnsForwardingRuleInput).describe(
      "DNS forwarding rules Set at create; cannot change.",
    ).nullish(),
    "dnsListeningEndpointAllowedCidrs": z.string().describe(
      "Comma-separated list of CIDRs that are allowed to send requests to the DNS listening endpoint Set at create; cannot change.",
    ).nullish(),
    "proximityPlacementGroup": ProximityPlacementGroupInput.describe(
      "Proximity placement group settings Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

/** Swamp extension model for Oracle.Database/networkAnchors. Registered at `@swamp/azure/oracle-database/network-anchor`. */
export const model = {
  type: "@swamp/azure/oracle-database/network-anchor",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Oracle.Database/networkAnchors as last read from Azure",
      schema: NetworkAnchor,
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
      description: "A network-anchor found by list, named from its ARM ID",
      schema: NetworkAnchor,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-anchor, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a NetworkAnchor",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-anchor is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a NetworkAnchor",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a NetworkAnchor",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-anchor resources; each is stored as an item named from its ARM ID. Operations: listBySubscription, listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription", "listByResourceGroup"])
          .default("listBySubscription")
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
  },
};
