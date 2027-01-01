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

// Auto-generated extension model for @swamp/azure/awsconnector/ec2-ipam
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/ec2Ipams.
 *
 * Get a Ec2Ipam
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Ipams/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Ipams/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Ipams/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Ipams/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Ipams",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/ec2Ipams",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AwsConnector",
    "resourceType": "ec2Ipams",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Ipams/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2024-12-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const IpamOperatingRegionInput = z.object({
  "regionName": z.string().describe("<p>The name of the operating Region.</p>")
    .nullish(),
});

const IpamStateEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: create-complete, create-failed, create-in-progress, delete-complete, delete-failed, delete-in-progress, isolate-complete, isolate-in-progress, modify-complete, modify-failed, modify-in-progress, restore-in-progress.",
  ).nullish(),
});

const TagInput = z.object({
  "key": z.string().describe(
    "<p>The key of the tag.</p> <p>Constraints: Tag keys are case-sensitive and accept a maximum of 127 Unicode characters. May not begin with <code>aws:</code>.</p>",
  ).nullish(),
  "value": z.string().describe(
    "<p>The value of the tag.</p> <p>Constraints: Tag values are case-sensitive and accept a maximum of 256 Unicode characters.</p>",
  ).nullish(),
});

const IpamTierEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: advanced, free.")
    .nullish(),
});

const AwsEc2IpamPropertiesInput = z.object({
  "defaultResourceDiscoveryAssociationId": z.string().describe(
    "<p>The IPAM's default resource discovery association ID.</p>",
  ).nullish(),
  "defaultResourceDiscoveryId": z.string().describe(
    "<p>The IPAM's default resource discovery ID.</p>",
  ).nullish(),
  "description": z.string().describe("<p>The description for the IPAM.</p>")
    .nullish(),
  "ipamArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the IPAM.</p>",
  ).nullish(),
  "ipamId": z.string().describe("<p>The ID of the IPAM.</p>").nullish(),
  "ipamRegion": z.string().describe(
    "<p>The Amazon Web Services Region of the IPAM.</p>",
  ).nullish(),
  "operatingRegions": z.array(IpamOperatingRegionInput).describe(
    "<p>The operating Regions for an IPAM. Operating Regions are Amazon Web Services Regions where the IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors resources in the Amazon Web Services Regions you select as operating Regions.</p> <p>For more information about operating Regions, see <a href='https://docs.aws.amazon.com/vpc/latest/ipam/create-ipam.html'>Create an IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>",
  ).nullish(),
  "ownerId": z.string().describe(
    "<p>The Amazon Web Services account ID of the owner of the IPAM.</p>",
  ).nullish(),
  "privateDefaultScopeId": z.string().describe(
    "<p>The ID of the IPAM's default private scope.</p>",
  ).nullish(),
  "publicDefaultScopeId": z.string().describe(
    "<p>The ID of the IPAM's default public scope.</p>",
  ).nullish(),
  "resourceDiscoveryAssociationCount": z.number().int().describe(
    "<p>The IPAM's resource discovery association count.</p>",
  ).nullish(),
  "scopeCount": z.number().int().describe(
    "<p>The number of scopes in the IPAM. The scope quota is 5. For more information on quotas, see <a href='https://docs.aws.amazon.com/vpc/latest/ipam/quotas-ipam.html'>Quotas in IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>",
  ).nullish(),
  "state": IpamStateEnumValueInput.describe("<p>The state of the IPAM.</p>")
    .nullish(),
  "stateMessage": z.string().describe("<p>The state message.</p>").nullish(),
  "tags": z.array(TagInput).describe(
    "<p>The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the filter value. For example, to find all resources that have a tag with the key <code>Owner</code> and the value <code>TeamA</code>, specify <code>tag:Owner</code> for the filter name and <code>TeamA</code> for the filter value.</p>",
  ).nullish(),
  "tier": IpamTierEnumValueInput.describe(
    "<p>IPAM is offered in a Free Tier and an Advanced Tier. For more information about the features available in each tier and the costs associated with the tiers, see <a href='http://aws.amazon.com/vpc/pricing/'>Amazon VPC pricing &gt; IPAM tab</a>.</p>",
  ).nullish(),
});

const Ec2IpamPropertiesInput = z.object({
  "awsProperties": AwsEc2IpamPropertiesInput.describe("AWS Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
});

const IpamOperatingRegionCreate: z.ZodType = z.object({
  "regionName": z.string().nullish(),
});

const IpamStateEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const IpamTierEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const AwsEc2IpamPropertiesCreate: z.ZodType = z.object({
  "defaultResourceDiscoveryAssociationId": z.string().nullish(),
  "defaultResourceDiscoveryId": z.string().nullish(),
  "description": z.string().nullish(),
  "ipamArn": z.string().nullish(),
  "ipamId": z.string().nullish(),
  "ipamRegion": z.string().nullish(),
  "operatingRegions": z.array(IpamOperatingRegionCreate).nullish(),
  "ownerId": z.string().nullish(),
  "privateDefaultScopeId": z.string().nullish(),
  "publicDefaultScopeId": z.string().nullish(),
  "resourceDiscoveryAssociationCount": z.number().int().nullish(),
  "scopeCount": z.number().int().nullish(),
  "state": IpamStateEnumValueCreate.nullish(),
  "stateMessage": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "tier": IpamTierEnumValueCreate.nullish(),
});

const Ec2IpamPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsEc2IpamPropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "awsAccountId": z.string().nullish(),
  "arn": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "awsSourceSchema": z.string().nullish(),
  "awsRegion": z.string().nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const IpamOperatingRegion = z.looseObject({
  "regionName": z.string().describe("<p>The name of the operating Region.</p>")
    .nullish(),
});

const IpamStateEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe(
    "<p>The key of the tag.</p> <p>Constraints: Tag keys are case-sensitive and accept a maximum of 127 Unicode characters. May not begin with <code>aws:</code>.</p>",
  ).nullish(),
  "value": z.string().describe(
    "<p>The value of the tag.</p> <p>Constraints: Tag values are case-sensitive and accept a maximum of 256 Unicode characters.</p>",
  ).nullish(),
});

const IpamTierEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const AwsEc2IpamProperties = z.looseObject({
  "defaultResourceDiscoveryAssociationId": z.string().describe(
    "<p>The IPAM's default resource discovery association ID.</p>",
  ).nullish(),
  "defaultResourceDiscoveryId": z.string().describe(
    "<p>The IPAM's default resource discovery ID.</p>",
  ).nullish(),
  "description": z.string().describe("<p>The description for the IPAM.</p>")
    .nullish(),
  "ipamArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the IPAM.</p>",
  ).nullish(),
  "ipamId": z.string().describe("<p>The ID of the IPAM.</p>").nullish(),
  "ipamRegion": z.string().describe(
    "<p>The Amazon Web Services Region of the IPAM.</p>",
  ).nullish(),
  "operatingRegions": z.array(IpamOperatingRegion).describe(
    "<p>The operating Regions for an IPAM. Operating Regions are Amazon Web Services Regions where the IPAM is allowed to manage IP address CIDRs. IPAM only discovers and monitors resources in the Amazon Web Services Regions you select as operating Regions.</p> <p>For more information about operating Regions, see <a href='https://docs.aws.amazon.com/vpc/latest/ipam/create-ipam.html'>Create an IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>.</p>",
  ).nullish(),
  "ownerId": z.string().describe(
    "<p>The Amazon Web Services account ID of the owner of the IPAM.</p>",
  ).nullish(),
  "privateDefaultScopeId": z.string().describe(
    "<p>The ID of the IPAM's default private scope.</p>",
  ).nullish(),
  "publicDefaultScopeId": z.string().describe(
    "<p>The ID of the IPAM's default public scope.</p>",
  ).nullish(),
  "resourceDiscoveryAssociationCount": z.number().int().describe(
    "<p>The IPAM's resource discovery association count.</p>",
  ).nullish(),
  "scopeCount": z.number().int().describe(
    "<p>The number of scopes in the IPAM. The scope quota is 5. For more information on quotas, see <a href='https://docs.aws.amazon.com/vpc/latest/ipam/quotas-ipam.html'>Quotas in IPAM</a> in the <i>Amazon VPC IPAM User Guide</i>. </p>",
  ).nullish(),
  "state": IpamStateEnumValue.describe("<p>The state of the IPAM.</p>")
    .nullish(),
  "stateMessage": z.string().describe("<p>The state message.</p>").nullish(),
  "tags": z.array(Tag).describe(
    "<p>The key/value combination of a tag assigned to the resource. Use the tag key in the filter name and the tag value as the filter value. For example, to find all resources that have a tag with the key <code>Owner</code> and the value <code>TeamA</code>, specify <code>tag:Owner</code> for the filter name and <code>TeamA</code> for the filter value.</p>",
  ).nullish(),
  "tier": IpamTierEnumValue.describe(
    "<p>IPAM is offered in a Free Tier and an Advanced Tier. For more information about the features available in each tier and the costs associated with the tiers, see <a href='http://aws.amazon.com/vpc/pricing/'>Amazon VPC pricing &gt; IPAM tab</a>.</p>",
  ).nullish(),
});

const Ec2IpamProperties = z.looseObject({
  "awsProperties": AwsEc2IpamProperties.describe("AWS Properties").nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const Ec2Ipam = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": Ec2IpamProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": Ec2IpamPropertiesCreate.nullish(),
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
  "name": z.string().describe("Name of the ec2-ipam (path parameter name).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": Ec2IpamPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/ec2Ipams. Registered at `@swamp/azure/awsconnector/ec2-ipam`. */
export const model = {
  type: "@swamp/azure/awsconnector/ec2-ipam",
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
      description: "Microsoft.AwsConnector/ec2Ipams as last read from Azure",
      schema: Ec2Ipam,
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
      description: "A ec2-ipam found by list, named from its ARM ID",
      schema: Ec2Ipam,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ec2-ipam, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Ec2Ipam",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ec2-ipam is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Ec2Ipam",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Ec2Ipam",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ec2-ipam resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
