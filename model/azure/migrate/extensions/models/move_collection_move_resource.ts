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

// Auto-generated extension model for @swamp/azure/migrate/move-collection-move-resource
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/moveCollections/moveResources.
 *
 * Gets the Move Resource.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}/moveResources/{moveResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}/moveResources/{moveResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}/moveResources/{moveResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}/moveResources",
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
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "moveCollections/moveResources",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}/moveResources/{moveResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "moveCollectionName": "moveCollectionName",
      "moveResourceName": "name",
    },
    "knownApiVersions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2021-01-01",
        null,
      ],
      [
        "properties.sourceId",
        "2021-01-01",
        null,
      ],
      [
        "properties.existingTargetId",
        "2021-01-01",
        null,
      ],
      [
        "properties.resourceSettings",
        "2021-01-01",
        null,
      ],
      [
        "properties.resourceSettings.resourceType",
        "2021-01-01",
        null,
      ],
      [
        "properties.resourceSettings.targetResourceName",
        "2021-01-01",
        null,
      ],
      [
        "properties.resourceSettings.targetResourceGroupName",
        "2022-08-01",
        null,
      ],
      [
        "properties.dependsOnOverrides",
        "2021-01-01",
        null,
      ],
      [
        "properties.dependsOnOverrides[].id",
        "2021-01-01",
        null,
      ],
      [
        "properties.dependsOnOverrides[].targetId",
        "2021-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ResourceSettingsInput: z.ZodType = z.looseObject({
  "resourceType": z.string().describe(
    "The resource type. For example, the value can be Microsoft.Compute/virtualMachines. Set at create; cannot change.",
  ),
  "targetResourceName": z.string().describe(
    "Gets or sets the target Resource name.",
  ).nullish(),
  "targetResourceGroupName": z.string().describe(
    "Gets or sets the target resource group name.",
  ).nullish(),
});

const MoveResourceDependencyOverrideInput: z.ZodType = z.object({
  "id": z.string().describe(
    "Gets or sets the ARM ID of the dependent resource.",
  ).nullish(),
  "targetId": z.string().describe(
    "Gets or sets the resource ARM id of either the MoveResource or the resource ARM ID of\r\nthe dependent resource.",
  ).nullish(),
});

const MoveResourcePropertiesInput: z.ZodType = z.object({
  "sourceId": z.string().describe(
    "Gets or sets the Source ARM Id of the resource.",
  ),
  "existingTargetId": z.string().describe(
    "Gets or sets the existing target ARM Id of the resource.",
  ).nullish(),
  "resourceSettings": ResourceSettingsInput.describe(
    "Gets or sets the resource settings.",
  ).nullish(),
  "dependsOnOverrides": z.array(MoveResourceDependencyOverrideInput).describe(
    "Gets or sets the move resource dependencies overrides.",
  ).nullish(),
});

const VirtualMachineResourceSettingsCreate: z.ZodType = z.looseObject({
  "resourceType": z.literal("Microsoft.Compute/virtualMachines"),
  "targetResourceName": z.string().nullish(),
  "targetResourceGroupName": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "userManagedIdentities": z.array(z.string()).nullish(),
  "targetAvailabilityZone": z.string().nullish(),
  "targetVmSize": z.string().nullish(),
  "targetAvailabilitySetId": z.string().nullish(),
});

const AvailabilitySetResourceSettingsCreate: z.ZodType = z.looseObject({
  "resourceType": z.literal("Microsoft.Compute/availabilitySets"),
  "targetResourceName": z.string().nullish(),
  "targetResourceGroupName": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "faultDomain": z.number().int().nullish(),
  "updateDomain": z.number().int().nullish(),
});

const NsgReferenceCreate: z.ZodType = z.object({
  "sourceArmResourceId": z.string().nullish(),
});

const SubnetResourceSettingsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "addressPrefix": z.string().nullish(),
  "networkSecurityGroup": NsgReferenceCreate.nullish(),
});

const VirtualNetworkResourceSettingsCreate: z.ZodType = z.looseObject({
  "resourceType": z.literal("Microsoft.Network/virtualNetworks"),
  "targetResourceName": z.string().nullish(),
  "targetResourceGroupName": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "enableDdosProtection": z.boolean().nullish(),
  "addressSpace": z.array(z.string()).nullish(),
  "dnsServers": z.array(z.string()).nullish(),
  "subnets": z.array(SubnetResourceSettingsCreate).nullish(),
});

const SubnetReferenceCreate: z.ZodType = z.object({
  "sourceArmResourceId": z.string().nullish(),
  "name": z.string().nullish(),
});

const LoadBalancerBackendAddressPoolReferenceCreate: z.ZodType = z.object({
  "sourceArmResourceId": z.string().nullish(),
  "name": z.string().nullish(),
});

const LoadBalancerNatRuleReferenceCreate: z.ZodType = z.object({
  "sourceArmResourceId": z.string().nullish(),
  "name": z.string().nullish(),
});

const PublicIpReferenceCreate: z.ZodType = z.object({
  "sourceArmResourceId": z.string().nullish(),
});

const NicIpConfigurationResourceSettingsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "privateIpAddress": z.string().nullish(),
  "privateIpAllocationMethod": z.string().nullish(),
  "subnet": SubnetReferenceCreate.nullish(),
  "primary": z.boolean().nullish(),
  "loadBalancerBackendAddressPools": z.array(
    LoadBalancerBackendAddressPoolReferenceCreate,
  ).nullish(),
  "loadBalancerNatRules": z.array(LoadBalancerNatRuleReferenceCreate).nullish(),
  "publicIp": PublicIpReferenceCreate.nullish(),
});

const NetworkInterfaceResourceSettingsCreate: z.ZodType = z.looseObject({
  "resourceType": z.literal("Microsoft.Network/networkInterfaces"),
  "targetResourceName": z.string().nullish(),
  "targetResourceGroupName": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "ipConfigurations": z.array(NicIpConfigurationResourceSettingsCreate)
    .nullish(),
  "enableAcceleratedNetworking": z.boolean().nullish(),
});

const NsgSecurityRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "access": z.string().nullish(),
  "description": z.string().nullish(),
  "destinationAddressPrefix": z.string().nullish(),
  "destinationPortRange": z.string().nullish(),
  "direction": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "protocol": z.string().nullish(),
  "sourceAddressPrefix": z.string().nullish(),
  "sourcePortRange": z.string().nullish(),
});

const NetworkSecurityGroupResourceSettingsCreate: z.ZodType = z.looseObject({
  "resourceType": z.literal("Microsoft.Network/networkSecurityGroups"),
  "targetResourceName": z.string().nullish(),
  "targetResourceGroupName": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "securityRules": z.array(NsgSecurityRuleCreate).nullish(),
});

const LBFrontendIPConfigurationResourceSettingsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "privateIpAddress": z.string().nullish(),
  "privateIpAllocationMethod": z.string().nullish(),
  "subnet": SubnetReferenceCreate.nullish(),
  "zones": z.string().nullish(),
});

const LBBackendAddressPoolResourceSettingsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const LoadBalancerResourceSettingsCreate: z.ZodType = z.looseObject({
  "resourceType": z.literal("Microsoft.Network/loadBalancers"),
  "targetResourceName": z.string().nullish(),
  "targetResourceGroupName": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": z.string().nullish(),
  "frontendIPConfigurations": z.array(
    LBFrontendIPConfigurationResourceSettingsCreate,
  ).nullish(),
  "backendAddressPools": z.array(LBBackendAddressPoolResourceSettingsCreate)
    .nullish(),
  "zones": z.string().nullish(),
});

const SqlServerResourceSettingsCreate: z.ZodType = z.looseObject({
  "resourceType": z.literal("Microsoft.Sql/servers"),
  "targetResourceName": z.string().nullish(),
  "targetResourceGroupName": z.string().nullish(),
});

const SqlElasticPoolResourceSettingsCreate: z.ZodType = z.looseObject({
  "resourceType": z.literal("Microsoft.Sql/servers/elasticPools"),
  "targetResourceName": z.string().nullish(),
  "targetResourceGroupName": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "zoneRedundant": z.string().nullish(),
});

const SqlDatabaseResourceSettingsCreate: z.ZodType = z.looseObject({
  "resourceType": z.literal("Microsoft.Sql/servers/databases"),
  "targetResourceName": z.string().nullish(),
  "targetResourceGroupName": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "zoneRedundant": z.string().nullish(),
});

const ResourceGroupResourceSettingsCreate: z.ZodType = z.looseObject({
  "resourceType": z.literal("resourceGroups"),
  "targetResourceName": z.string().nullish(),
  "targetResourceGroupName": z.string().nullish(),
});

const PublicIPAddressResourceSettingsCreate: z.ZodType = z.looseObject({
  "resourceType": z.literal("Microsoft.Network/publicIPAddresses"),
  "targetResourceName": z.string().nullish(),
  "targetResourceGroupName": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "domainNameLabel": z.string().nullish(),
  "fqdn": z.string().nullish(),
  "publicIpAllocationMethod": z.string().nullish(),
  "sku": z.string().nullish(),
  "zones": z.string().nullish(),
});

const KeyVaultResourceSettingsCreate: z.ZodType = z.looseObject({
  "resourceType": z.literal("Microsoft.KeyVault/vaults"),
  "targetResourceName": z.string().nullish(),
  "targetResourceGroupName": z.string().nullish(),
});

const DiskEncryptionSetResourceSettingsCreate: z.ZodType = z.looseObject({
  "resourceType": z.literal("Microsoft.Compute/diskEncryptionSets"),
  "targetResourceName": z.string().nullish(),
  "targetResourceGroupName": z.string().nullish(),
});

const ResourceSettingsCreate: z.ZodType = z.union([
  VirtualMachineResourceSettingsCreate,
  AvailabilitySetResourceSettingsCreate,
  VirtualNetworkResourceSettingsCreate,
  NetworkInterfaceResourceSettingsCreate,
  NetworkSecurityGroupResourceSettingsCreate,
  LoadBalancerResourceSettingsCreate,
  SqlServerResourceSettingsCreate,
  SqlElasticPoolResourceSettingsCreate,
  SqlDatabaseResourceSettingsCreate,
  ResourceGroupResourceSettingsCreate,
  PublicIPAddressResourceSettingsCreate,
  KeyVaultResourceSettingsCreate,
  DiskEncryptionSetResourceSettingsCreate,
  z.object({
    "resourceType": z.string().nullish(),
    "targetResourceName": z.string().nullish(),
    "targetResourceGroupName": z.string().nullish(),
  }),
]);

const MoveResourceDependencyOverrideCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "targetId": z.string().nullish(),
});

const MoveResourcePropertiesCreate: z.ZodType = z.object({
  "sourceId": z.string().nullish(),
  "existingTargetId": z.string().nullish(),
  "resourceSettings": ResourceSettingsCreate.nullish(),
  "dependsOnOverrides": z.array(MoveResourceDependencyOverrideCreate).nullish(),
});

const ResourceSettings: z.ZodType = z.looseObject({
  "resourceType": z.string().describe(
    "The resource type. For example, the value can be Microsoft.Compute/virtualMachines.",
  ).nullish(),
  "targetResourceName": z.string().describe(
    "Gets or sets the target Resource name.",
  ).nullish(),
  "targetResourceGroupName": z.string().describe(
    "Gets or sets the target resource group name.",
  ).nullish(),
});

const JobStatus: z.ZodType = z.looseObject({
  "jobName": z.string().describe("Defines the job name.").nullish(),
  "jobProgress": z.string().describe(
    "Gets or sets the monitoring job percentage.",
  ).nullish(),
});

const MoveResourceErrorBody: z.ZodType = z.looseObject({
  "code": z.string().describe(
    "An identifier for the error. Codes are invariant and are intended to be consumed programmatically.",
  ).nullish(),
  "message": z.string().describe(
    "A message describing the error, intended to be suitable for display in a user interface.",
  ).nullish(),
  "target": z.string().describe(
    "The target of the particular error. For example, the name of the property in error.",
  ).nullish(),
  "details": z.array(z.lazy(() => MoveResourceErrorBody)).describe(
    "A list of additional details about the error.",
  ).nullish(),
});

const MoveResourceError: z.ZodType = z.looseObject({
  "properties": MoveResourceErrorBody.describe("The move resource error body.")
    .nullish(),
});

const ManualResolutionProperties: z.ZodType = z.looseObject({
  "targetId": z.string().describe(
    "Gets or sets the target resource ARM ID of the dependent resource if the resource type is Manual.",
  ).nullish(),
});

const AutomaticResolutionProperties: z.ZodType = z.looseObject({
  "moveResourceId": z.string().describe(
    "Gets the MoveResource ARM ID of\r\nthe dependent resource if the resolution type is Automatic.",
  ).nullish(),
});

const MoveResourceDependency: z.ZodType = z.looseObject({
  "id": z.string().describe("Gets the source ARM ID of the dependent resource.")
    .nullish(),
  "resolutionStatus": z.string().describe(
    "Gets the dependency resolution status.",
  ).nullish(),
  "resolutionType": z.string().describe("Defines the resolution type.")
    .nullish(),
  "dependencyType": z.string().describe("Defines the dependency type.")
    .nullish(),
  "manualResolution": ManualResolutionProperties.describe(
    "Defines the properties for manual resolution.",
  ).nullish(),
  "automaticResolution": AutomaticResolutionProperties.describe(
    "Defines the properties for automatic resolution.",
  ).nullish(),
  "isOptional": z.string().describe(
    "Gets or sets a value indicating whether the dependency is optional.",
  ).nullish(),
});

const MoveResourceDependencyOverride: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Gets or sets the ARM ID of the dependent resource.",
  ).nullish(),
  "targetId": z.string().describe(
    "Gets or sets the resource ARM id of either the MoveResource or the resource ARM ID of\r\nthe dependent resource.",
  ).nullish(),
});

const MoveResourceProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe("Defines the provisioning states.")
    .nullish(),
  "sourceId": z.string().describe(
    "Gets or sets the Source ARM Id of the resource.",
  ).nullish(),
  "targetId": z.string().describe(
    "Gets or sets the Target ARM Id of the resource.",
  ).nullish(),
  "existingTargetId": z.string().describe(
    "Gets or sets the existing target ARM Id of the resource.",
  ).nullish(),
  "resourceSettings": ResourceSettings.describe(
    "Gets or sets the resource settings.",
  ).nullish(),
  "sourceResourceSettings": ResourceSettings.describe(
    "Gets or sets the source resource settings.",
  ).nullish(),
  "moveStatus": z.looseObject({
    "moveState": z.string().describe("Defines the MoveResource states.")
      .nullish(),
    "jobStatus": JobStatus.describe("Defines the job status.").nullish(),
    "errors": MoveResourceError.describe(
      "An error response from the azure resource mover service.",
    ).nullish(),
  }).describe("Defines the move resource status.").nullish(),
  "dependsOn": z.array(MoveResourceDependency).describe(
    "Gets or sets the move resource dependencies.",
  ).nullish(),
  "dependsOnOverrides": z.array(MoveResourceDependencyOverride).describe(
    "Gets or sets the move resource dependencies overrides.",
  ).nullish(),
  "isResolveRequired": z.boolean().describe(
    "Gets a value indicating whether the resolve action is required over the move collection.",
  ).nullish(),
  "errors": z.looseObject({
    "properties": MoveResourceErrorBody.describe(
      "The move resource error body.",
    ).nullish(),
  }).describe("Defines the move resource errors.").nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const MoveResource: z.ZodType = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "properties": MoveResourceProperties.describe(
    "Defines the move resource properties.",
  ).nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MoveResourcePropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "moveCollectionName": z.string().describe(
    "Path parameter moveCollectionName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the move-collection-move-resource (path parameter moveResourceName).",
  ).optional(),
  "properties": MoveResourcePropertiesInput.describe(
    "Defines the move resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/moveCollections/moveResources. Registered at `@swamp/azure/migrate/move-collection-move-resource`. */
export const model = {
  type: "@swamp/azure/migrate/move-collection-move-resource",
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
      description:
        "Microsoft.Migrate/moveCollections/moveResources as last read from Azure",
      schema: MoveResource,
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
        "A move-collection-move-resource found by list, named from its ARM ID",
      schema: MoveResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the move-collection-move-resource, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the Move Resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the move-collection-move-resource is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a Move Resource from the move collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List move-collection-move-resource resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For example, you can use $filter=Properties/ProvisioningState eq 'Succeeded'.",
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
