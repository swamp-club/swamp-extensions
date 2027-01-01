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

// Auto-generated extension model for @swamp/azure/scom/managed-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Scom/managedInstances.
 *
 * Get SCOM managed instance details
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scom/managedInstances/{instanceName}",
    "lro": true,
    "query": [
      {
        "arg": "validationMode",
        "wire": "validationMode",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-07-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scom/managedInstances/{instanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-07-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scom/managedInstances/{instanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-07-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scom/managedInstances/{instanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-07-07-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scom/managedInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-07-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Scom/managedInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-07-preview",
    ],
  },
  "linkLogAnalytics": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scom/managedInstances/{instanceName}/linkLogAnalytics",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "workspaceId",
        "wire": "workspaceId",
      },
      {
        "arg": "dataTypes",
        "wire": "dataTypes",
      },
      {
        "arg": "importData",
        "wire": "importData",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-07-preview",
    ],
  },
  "patchServers": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scom/managedInstances/{instanceName}/patchServers",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-07-preview",
    ],
  },
  "scale": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scom/managedInstances/{instanceName}/setServerCount",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "serverCount",
        "wire": "serverCount",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-07-preview",
    ],
  },
  "unlinkLogAnalytics": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scom/managedInstances/{instanceName}/unlinkLogAnalytics",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-07-preview",
    ],
  },
  "updateLogAnalytics": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scom/managedInstances/{instanceName}/updateLogAnalytics",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "dataTypes",
        "wire": "dataTypes",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-07-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Scom",
    "resourceType": "managedInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Scom/managedInstances/{instanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "instanceName": "name",
    },
    "knownApiVersions": [
      "2023-07-07-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DatabaseInstancePropertiesInput = z.object({
  "databaseInstanceId": z.string().describe(
    "Resource Id of existing database instance",
  ).nullish(),
});

const DomainControllerPropertiesInput = z.object({
  "domainName": z.string().describe("Fully qualified domain name").nullish(),
  "dnsServer": z.string().describe("IP address of DNS server ").nullish(),
  "ouPath": z.string().describe(
    "Organizational Unit path in which the SCOM servers will be present",
  ).nullish(),
});

const DomainUserCredentialsInput = z.object({
  "keyVaultUrl": z.string().describe(
    "Key vault url to get the domain username and password",
  ).nullish(),
  "userNameSecret": z.string().meta({ sensitive: true }).describe(
    "Domain user name secret ",
  ).nullish(),
  "passwordSecret": z.string().meta({ sensitive: true }).describe(
    "Domain Password secret ",
  ).nullish(),
});

const GmsaDetailsInput = z.object({
  "loadBalancerIP": z.string().describe(
    "Frontend IP configuration for Load Balancer, which should be an available IP in customer VNet",
  ).nullish(),
  "gmsaAccount": z.string().describe(
    "gMSA account under which context all Management Server services will run",
  ).nullish(),
  "managementServerGroupName": z.string().describe(
    "OnPrem AD Computer Group where we will join VMs for ease of management",
  ).nullish(),
  "dnsName": z.string().describe(
    "Frontend DNS name for Load Balancer which will be used by Agents to initiate communication",
  ).nullish(),
});

const AzureHybridBenefitPropertiesInput = z.object({
  "scomLicenseType": z.string().describe(
    "SCOM license type. Maximize savings by using license you already own Known values: None, AzureHybridBenefit.",
  ).nullish(),
  "windowsServerLicenseType": z.string().describe(
    "Specifies that the image or disk that is being used was licensed on-premises. <br><br> For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-windows-hybrid-use-benefit-licensing?toc=%2fazure%2fvirtual-machines%2fwindows%2ftoc.json) Known values: None, AzureHybridBenefit.",
  ).nullish(),
  "sqlServerLicenseType": z.string().describe(
    "SQL Server license type. Maximize savings by using Azure Hybrid Benefit for SQL Server with license you already own Known values: None, AzureHybridBenefit.",
  ).nullish(),
});

const MonitoringInstancePropertiesInput = z.object({
  "vNetSubnetId": z.string().describe(
    "Virtual Network subnet id on which Aquila instance will be provisioned",
  ).nullish(),
  "databaseInstance": DatabaseInstancePropertiesInput.describe(
    "The database instance where the SCOM Operational and Warehouse databases will be stored.",
  ).nullish(),
  "domainController": DomainControllerPropertiesInput.describe(
    "Domain controller details",
  ).nullish(),
  "domainUserCredentials": DomainUserCredentialsInput.describe(
    "Domain user which will be used to join VMs to domain and login to VMs.",
  ).nullish(),
  "gmsaDetails": GmsaDetailsInput.describe(
    "Gmsa Details for load balancer and vmss",
  ).nullish(),
  "azureHybridBenefit": AzureHybridBenefitPropertiesInput.describe(
    "The properties to enable Azure Hybrid benefit for various SCOM infrastructure license.",
  ).nullish(),
});

const UserIdentityInput = z.object({});

const ManagedIdentityInput = z.object({
  "type": z.string().describe(
    "The identity type Known values: None, UserAssigned, SystemAssigned, SystemAssigned,UserAssigned.",
  ).nullish(),
  "userAssignedIdentities": z.record(z.string(), UserIdentityInput.nullable())
    .describe("The resource ids of the user assigned identities to use")
    .nullish(),
});

const DatabaseInstancePropertiesCreate: z.ZodType = z.object({
  "databaseInstanceId": z.string().nullish(),
});

const DomainControllerPropertiesCreate: z.ZodType = z.object({
  "domainName": z.string().nullish(),
  "dnsServer": z.string().nullish(),
  "ouPath": z.string().nullish(),
});

const DomainUserCredentialsCreate: z.ZodType = z.object({
  "keyVaultUrl": z.string().nullish(),
  "userNameSecret": z.string().nullish(),
  "passwordSecret": z.string().nullish(),
});

const GmsaDetailsCreate: z.ZodType = z.object({
  "loadBalancerIP": z.string().nullish(),
  "gmsaAccount": z.string().nullish(),
  "managementServerGroupName": z.string().nullish(),
  "dnsName": z.string().nullish(),
});

const AzureHybridBenefitPropertiesCreate: z.ZodType = z.object({
  "scomLicenseType": z.string().nullish(),
  "windowsServerLicenseType": z.string().nullish(),
  "sqlServerLicenseType": z.string().nullish(),
});

const MonitoringInstancePropertiesCreate: z.ZodType = z.object({
  "vNetSubnetId": z.string().nullish(),
  "databaseInstance": DatabaseInstancePropertiesCreate.nullish(),
  "domainController": DomainControllerPropertiesCreate.nullish(),
  "domainUserCredentials": DomainUserCredentialsCreate.nullish(),
  "gmsaDetails": GmsaDetailsCreate.nullish(),
  "azureHybridBenefit": AzureHybridBenefitPropertiesCreate.nullish(),
});

const UserIdentityCreate: z.ZodType = z.object({});

const ManagedIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(z.string(), UserIdentityCreate.nullable())
    .nullish(),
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

const ManagementServerProperties = z.looseObject({
  "serverName": z.string().describe("Management server Name").nullish(),
  "vmResId": z.string().describe(
    "Azure VM Resource Id of the Management server.",
  ).nullish(),
  "fqdn": z.string().describe("Management server Fully Qualified Domain Name.")
    .nullish(),
  "serverRoles": z.string().describe(
    "Represent whether the Server is a Management Server and/or Web Console Server.",
  ).nullish(),
  "healthState": z.string().describe("Management server health state.")
    .nullish(),
});

const DatabaseInstanceProperties = z.looseObject({
  "databaseInstanceId": z.string().describe(
    "Resource Id of existing database instance",
  ).nullish(),
  "databaseFqdn": z.string().describe(
    "Fully qualified domain name of existing database instance",
  ).nullish(),
  "dwDatabaseName": z.string().describe(
    "Name of warehouse database on database instance",
  ).nullish(),
  "operationalDatabaseId": z.string().describe(
    "Resource Id of operational database on database instance",
  ).nullish(),
  "dwDatabaseId": z.string().describe(
    "Resource Id of warehouse database on database instance",
  ).nullish(),
});

const DomainControllerProperties = z.looseObject({
  "domainName": z.string().describe("Fully qualified domain name").nullish(),
  "dnsServer": z.string().describe("IP address of DNS server ").nullish(),
  "ouPath": z.string().describe(
    "Organizational Unit path in which the SCOM servers will be present",
  ).nullish(),
});

const DomainUserCredentials = z.looseObject({
  "keyVaultUrl": z.string().describe(
    "Key vault url to get the domain username and password",
  ).nullish(),
  "userNameSecret": z.string().meta({ sensitive: true }).describe(
    "Domain user name secret ",
  ).nullish(),
  "passwordSecret": z.string().meta({ sensitive: true }).describe(
    "Domain Password secret ",
  ).nullish(),
});

const GmsaDetails = z.looseObject({
  "loadBalancerIP": z.string().describe(
    "Frontend IP configuration for Load Balancer, which should be an available IP in customer VNet",
  ).nullish(),
  "gmsaAccount": z.string().describe(
    "gMSA account under which context all Management Server services will run",
  ).nullish(),
  "managementServerGroupName": z.string().describe(
    "OnPrem AD Computer Group where we will join VMs for ease of management",
  ).nullish(),
  "dnsName": z.string().describe(
    "Frontend DNS name for Load Balancer which will be used by Agents to initiate communication",
  ).nullish(),
});

const AzureHybridBenefitProperties = z.looseObject({
  "scomLicenseType": z.string().describe(
    "SCOM license type. Maximize savings by using license you already own",
  ).nullish(),
  "windowsServerLicenseType": z.string().describe(
    "Specifies that the image or disk that is being used was licensed on-premises. <br><br> For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/virtual-machines-windows-hybrid-use-benefit-licensing?toc=%2fazure%2fvirtual-machines%2fwindows%2ftoc.json)",
  ).nullish(),
  "sqlServerLicenseType": z.string().describe(
    "SQL Server license type. Maximize savings by using Azure Hybrid Benefit for SQL Server with license you already own",
  ).nullish(),
});

const LogAnalyticsConfiguration = z.looseObject({
  "workspaceId": z.string().describe(
    "The resource ID of the Log Analytics workspace to be used.",
  ).nullish(),
  "dataTypes": z.array(z.string()).describe(
    "The types of data to be ingested to Log Analytics workspace.",
  ).nullish(),
  "importData": z.boolean().describe(
    "A one-time optional parameter to import data of last 7 days.",
  ).nullish(),
});

const ManagedInstanceOperationStatus = z.looseObject({
  "operationName": z.string().describe("Operation Name").nullish(),
  "operationState": z.string().describe("Operation status").nullish(),
  "id": z.string().describe("Operation id").nullish(),
});

const MonitoringInstanceProperties = z.looseObject({
  "productVersion": z.string().describe(
    "SCOM product version to be installed on instance",
  ).nullish(),
  "vNetSubnetId": z.string().describe(
    "Virtual Network subnet id on which Aquila instance will be provisioned",
  ).nullish(),
  "managementEndpoints": z.array(ManagementServerProperties).describe(
    "List of management server endpoints",
  ).nullish(),
  "databaseInstance": DatabaseInstanceProperties.describe(
    "The database instance where the SCOM Operational and Warehouse databases will be stored.",
  ).nullish(),
  "domainController": DomainControllerProperties.describe(
    "Domain controller details",
  ).nullish(),
  "domainUserCredentials": DomainUserCredentials.describe(
    "Domain user which will be used to join VMs to domain and login to VMs.",
  ).nullish(),
  "gmsaDetails": GmsaDetails.describe("Gmsa Details for load balancer and vmss")
    .nullish(),
  "azureHybridBenefit": AzureHybridBenefitProperties.describe(
    "The properties to enable Azure Hybrid benefit for various SCOM infrastructure license.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state.",
  ).nullish(),
  "logAnalyticsProperties": LogAnalyticsConfiguration.describe(
    "Details of Log Analytics workspace and data being ingested.",
  ).nullish(),
  "operationsStatus": z.array(ManagedInstanceOperationStatus).describe(
    "Gets status of current and latest SCOM managed instance operations.",
  ).nullish(),
});

const UserIdentity = z.looseObject({
  "principalId": z.string().describe("The Azure Active Directory principal id.")
    .nullish(),
  "clientId": z.string().describe("The Azure Active Directory client id.")
    .nullish(),
});

const ManagedIdentity = z.looseObject({
  "type": z.string().describe("The identity type").nullish(),
  "principalId": z.string().describe("System Assigned Identity ObjectId.")
    .nullish(),
  "tenantId": z.string().describe("The Azure Active Directory tenant id.")
    .nullish(),
  "userAssignedIdentities": z.record(z.string(), UserIdentity.nullable())
    .describe("The resource ids of the user assigned identities to use")
    .nullish(),
});

const ManagedInstance = z.looseObject({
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
  "properties": MonitoringInstanceProperties.describe(
    "The properties of a SCOM instance resource",
  ).nullish(),
  "identity": ManagedIdentity.describe(
    "The Azure Active Directory identity of the SCOM instance",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MonitoringInstancePropertiesCreate.nullish(),
  "identity": ManagedIdentityCreate.nullish(),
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
    "Name of the managed-instance (path parameter instanceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": MonitoringInstancePropertiesInput.describe(
    "The properties of a SCOM instance resource",
  ).nullish(),
  "identity": ManagedIdentityInput.describe(
    "The Azure Active Directory identity of the SCOM instance Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Scom/managedInstances. Registered at `@swamp/azure/scom/managed-instance`. */
export const model = {
  type: "@swamp/azure/scom/managed-instance",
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
      description: "Microsoft.Scom/managedInstances as last read from Azure",
      schema: ManagedInstance,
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
      description: "A managed-instance found by list, named from its ARM ID",
      schema: ManagedInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-instance, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "validationMode": z.boolean().describe(
          "Validation mode for the SCOM managed instance",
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
      description: "Get SCOM managed instance details",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch SCOM managed instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a SCOM managed instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-instance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "linkLogAnalytics": {
      description: "Link Log Analytics workspace for SCOM monitoring instance",
      arguments: z.object({
        "workspaceId": z.string().describe(
          "The resource ID of the Log Analytics workspace to be used.",
        ).nullish(),
        "dataTypes": z.array(z.string()).describe(
          "The types of data to be ingested to Log Analytics workspace.",
        ).nullish(),
        "importData": z.boolean().describe(
          "A one-time optional parameter to import data of last 7 days.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["linkLogAnalytics"],
          "linkLogAnalytics",
          args,
          true,
        ),
    },
    "patchServers": {
      description: "Update SCOM servers with latest scom software.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["patchServers"],
          "patchServers",
          args,
          true,
        ),
    },
    "scale": {
      description: "Scaling SCOM managed instance.",
      arguments: z.object({
        "serverCount": z.number().int().describe(
          "Required management server count",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["scale"], "scale", args, true),
    },
    "unlinkLogAnalytics": {
      description:
        "Unlink Log Analytics workspace for SCOM monitoring instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unlinkLogAnalytics"],
          "unlinkLogAnalytics",
          args,
          true,
        ),
    },
    "updateLogAnalytics": {
      description:
        "Update configuration for log analytics linking for SCOM monitoring instance",
      arguments: z.object({
        "dataTypes": z.array(z.string()).describe(
          "The types of data to be ingested to Log Analytics workspace.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateLogAnalytics"],
          "updateLogAnalytics",
          args,
          true,
        ),
    },
  },
};
