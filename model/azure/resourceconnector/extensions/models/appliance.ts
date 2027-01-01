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

// Auto-generated extension model for @swamp/azure/resourceconnector/appliance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ResourceConnector/appliances.
 *
 * Appliances definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ResourceConnector/appliances/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2022-10-27",
      "2022-04-15-preview",
      "2021-10-31-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ResourceConnector/appliances/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2022-10-27",
      "2022-04-15-preview",
      "2021-10-31-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ResourceConnector/appliances/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2022-10-27",
      "2022-04-15-preview",
      "2021-10-31-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ResourceConnector/appliances/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-01-preview",
      "2022-10-27",
      "2022-04-15-preview",
      "2021-10-31-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ResourceConnector/appliances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2022-10-27",
      "2022-04-15-preview",
      "2021-10-31-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceConnector/appliances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2022-10-27",
      "2022-04-15-preview",
      "2021-10-31-preview",
    ],
  },
  "listClusterUserCredential": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ResourceConnector/appliances/{resourceName}/listClusterUserCredential",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2022-10-27",
      "2022-04-15-preview",
      "2021-10-31-preview",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ResourceConnector/appliances/{resourceName}/listkeys",
    "lro": false,
    "query": [
      {
        "arg": "artifactType",
        "wire": "artifactType",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2022-10-27",
    ],
  },
  "getUpgradeGraph": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ResourceConnector/appliances/{resourceName}/upgradeGraphs/{upgradeGraph}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2022-10-27",
      "2022-04-15-preview",
    ],
    "pathArgs": {
      "upgradeGraph": "upgradeGraph",
    },
  },
  "listClusterCustomerUserCredential": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ResourceConnector/appliances/{resourceName}/listClusterCustomerUserCredential",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-04-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ResourceConnector",
    "resourceType": "appliances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ResourceConnector/appliances/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
      "2022-10-27",
      "2022-04-15-preview",
      "2021-10-31-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2022-10-27",
        null,
      ],
      [
        "tags",
        "2022-10-27",
        null,
      ],
      [
        "location",
        "2022-10-27",
        null,
      ],
      [
        "properties",
        "2022-10-27",
        null,
      ],
      [
        "properties.distro",
        "2022-10-27",
        null,
      ],
      [
        "properties.infrastructureConfig",
        "2022-10-27",
        null,
      ],
      [
        "properties.infrastructureConfig.provider",
        "2022-10-27",
        null,
      ],
      [
        "properties.publicKey",
        "2022-10-27",
        null,
      ],
      [
        "properties.version",
        "2022-10-27",
        null,
      ],
      [
        "properties.networkProfile",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.networkProfile.proxyConfiguration",
        "2022-10-27",
        null,
      ],
      [
        "properties.networkProfile.proxyConfiguration.version",
        "2022-10-27",
        null,
      ],
      [
        "properties.networkProfile.dnsConfiguration",
        "2022-10-27",
        null,
      ],
      [
        "properties.networkProfile.dnsConfiguration.version",
        "2022-10-27",
        null,
      ],
      [
        "properties.networkProfile.gatewayConfiguration",
        "2022-10-27",
        null,
      ],
      [
        "properties.networkProfile.gatewayConfiguration.version",
        "2022-10-27",
        null,
      ],
      [
        "identity",
        "2022-10-27",
        null,
      ],
      [
        "identity.type",
        "2022-10-27",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AppliancePropertiesInfrastructureConfigInput = z.object({
  "provider": z.string().describe(
    "Information about the connected appliance. Known values: VMWare, HCI, SCVMM.",
  ).nullish(),
});

const ProxyConfigurationInput = z.object({
  "version": z.string().describe("Version of the proxy configuration.")
    .nullish(),
});

const DnsConfigurationInput = z.object({
  "version": z.string().describe("Version of the DNS configuration.").nullish(),
});

const GatewayConfigurationInput = z.object({
  "version": z.string().describe("Version of the Arc Gateway configuration.")
    .nullish(),
});

const NetworkProfileInput = z.object({
  "proxyConfiguration": ProxyConfigurationInput.describe(
    "Contains proxy information about the Appliance",
  ).nullish(),
  "dnsConfiguration": DnsConfigurationInput.describe(
    "Contains DNS information about the Appliance",
  ).nullish(),
  "gatewayConfiguration": GatewayConfigurationInput.describe(
    "Contains Arc Gateway information about the Appliance",
  ).nullish(),
});

const AppliancePropertiesInput = z.object({
  "distro": z.string().describe(
    "Represents a supported Fabric/Infra. (AKSEdge etc...). Known values: AKSEdge.",
  ).nullish(),
  "infrastructureConfig": AppliancePropertiesInfrastructureConfigInput.describe(
    "Contains infrastructure information about the Appliance",
  ).nullish(),
  "publicKey": z.string().describe(
    "Certificates pair used to download MSI certificate from HIS. Can only be set once.",
  ).nullish(),
  "version": z.string().describe("Version of the Appliance").nullish(),
  "networkProfile": NetworkProfileInput.describe(
    "Contains network information about the Appliance",
  ).nullish(),
});

const IdentityInput = z.object({
  "type": z.string().describe(
    "The identity type. Known values: SystemAssigned, None.",
  ).nullish(),
});

const AppliancePropertiesInfrastructureConfigCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
});

const ProxyConfigurationCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
});

const DnsConfigurationCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
});

const GatewayConfigurationCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "proxyConfiguration": ProxyConfigurationCreate.nullish(),
  "dnsConfiguration": DnsConfigurationCreate.nullish(),
  "gatewayConfiguration": GatewayConfigurationCreate.nullish(),
});

const AppliancePropertiesCreate: z.ZodType = z.object({
  "distro": z.string().nullish(),
  "infrastructureConfig": AppliancePropertiesInfrastructureConfigCreate
    .nullish(),
  "publicKey": z.string().nullish(),
  "version": z.string().nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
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

const AppliancePropertiesInfrastructureConfig = z.looseObject({
  "provider": z.string().describe("Information about the connected appliance.")
    .nullish(),
});

const Event = z.looseObject({
  "type": z.string().describe(
    "The type of event is used to classify how the event was initiated.",
  ).nullish(),
  "code": z.string().describe(
    "Code is used to break down the event further to identify why it occurred.",
  ).nullish(),
  "status": z.string().describe(
    "Status is used to represent the outcome of the event.",
  ).nullish(),
  "message": z.string().describe(
    "Message is intended to be actionable and should be used to inform the user of the event.",
  ).nullish(),
  "severity": z.string().describe(
    "Severity is the classification of the event to relay the importance of the event.",
  ).nullish(),
  "timestamp": z.string().describe("Timestamp is the time the event occurred.")
    .nullish(),
});

const ProxyConfiguration = z.looseObject({
  "version": z.string().describe("Version of the proxy configuration.")
    .nullish(),
});

const DnsConfiguration = z.looseObject({
  "version": z.string().describe("Version of the DNS configuration.").nullish(),
});

const GatewayConfiguration = z.looseObject({
  "version": z.string().describe("Version of the Arc Gateway configuration.")
    .nullish(),
});

const NetworkProfile = z.looseObject({
  "proxyConfiguration": ProxyConfiguration.describe(
    "Contains proxy information about the Appliance",
  ).nullish(),
  "dnsConfiguration": DnsConfiguration.describe(
    "Contains DNS information about the Appliance",
  ).nullish(),
  "gatewayConfiguration": GatewayConfiguration.describe(
    "Contains Arc Gateway information about the Appliance",
  ).nullish(),
});

const ApplianceProperties = z.looseObject({
  "distro": z.string().describe(
    "Represents a supported Fabric/Infra. (AKSEdge etc...).",
  ).nullish(),
  "infrastructureConfig": AppliancePropertiesInfrastructureConfig.describe(
    "Contains infrastructure information about the Appliance",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The current deployment or provisioning state, which only appears in the response.",
  ).nullish(),
  "publicKey": z.string().describe(
    "Certificates pair used to download MSI certificate from HIS. Can only be set once.",
  ).nullish(),
  "status": z.string().describe(
    "Appliance’s health and state of connection to on-prem. This list of values is not exhaustive.",
  ).nullish(),
  "version": z.string().describe("Version of the Appliance").nullish(),
  "events": z.array(Event).describe(
    "A list of events that occurred on the Appliance to relay information to the user.",
  ).nullish(),
  "networkProfile": NetworkProfile.describe(
    "Contains network information about the Appliance",
  ).nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
});

const Appliance = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Appliances name.").nullish(),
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
  "properties": ApplianceProperties.describe(
    "The set of properties specific to an Appliance",
  ).nullish(),
  "identity": Identity.describe("Identity for the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AppliancePropertiesCreate.nullish(),
  "identity": IdentityCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the appliance (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": AppliancePropertiesInput.describe(
    "The set of properties specific to an Appliance",
  ).nullish(),
  "identity": IdentityInput.describe("Identity for the resource.").nullish(),
});

/** Swamp extension model for Microsoft.ResourceConnector/appliances. Registered at `@swamp/azure/resourceconnector/appliance`. */
export const model = {
  type: "@swamp/azure/resourceconnector/appliance",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listClusterCustomerUserCredential",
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
        "Microsoft.ResourceConnector/appliances as last read from Azure",
      schema: Appliance,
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
      description: "A appliance found by list, named from its ARM ID",
      schema: Appliance,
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
        "Create the appliance, or converge it to the definition (PUT is idempotent).",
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
        "Gets the details of an Appliance with a specified resource group and name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the appliance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an Appliance with the specified Resource Name in the specified Resource Group and Subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an Appliance with the specified Resource Name, Resource Group, and Subscription Id.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List appliance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "listClusterUserCredential": {
      description:
        "Returns the cluster user credentials for the dedicated appliance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listClusterUserCredential"],
          "listClusterUserCredential",
          args,
          false,
          "secretResult",
        ),
    },
    "listKeys": {
      description:
        "Returns the cluster customer credentials for the dedicated appliance.",
      arguments: z.object({
        "artifactType": z.string().describe(
          "This sets the type of artifact being returned, when empty no artifact endpoint is returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "getUpgradeGraph": {
      description:
        "Gets the upgrade graph of an Appliance with a specified resource group and name and specific release train.",
      arguments: z.object({
        "upgradeGraph": z.string().describe("Path parameter upgradeGraph."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getUpgradeGraph"],
          "getUpgradeGraph",
          args,
          false,
        ),
    },
    "listClusterCustomerUserCredential": {
      description:
        "Returns the cluster customer user credentials for the dedicated appliance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listClusterCustomerUserCredential"],
          "listClusterCustomerUserCredential",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
