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

// Auto-generated extension model for @swamp/azure/hdinsight/cluster-application-azureasyncoperation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HDInsight/clusters/applications/azureasyncoperations.
 *
 * The HDInsight cluster application
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/applications/{applicationName}/azureasyncoperations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HDInsight",
    "resourceType": "clusters/applications/azureasyncoperations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/applications/{applicationName}/azureasyncoperations/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "applicationName": "applicationName",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const AutoscaleCapacity = z.looseObject({
  "minInstanceCount": z.number().int().describe(
    "The minimum instance count of the cluster",
  ).nullish(),
  "maxInstanceCount": z.number().int().describe(
    "The maximum instance count of the cluster",
  ).nullish(),
});

const AutoscaleTimeAndCapacity = z.looseObject({
  "time": z.string().describe("24-hour time in the form xx:xx").nullish(),
  "minInstanceCount": z.number().int().describe(
    "The minimum instance count of the cluster",
  ).nullish(),
  "maxInstanceCount": z.number().int().describe(
    "The maximum instance count of the cluster",
  ).nullish(),
});

const AutoscaleSchedule = z.looseObject({
  "days": z.array(z.string()).describe(
    "Days of the week for a schedule-based autoscale rule",
  ).nullish(),
  "timeAndCapacity": AutoscaleTimeAndCapacity.describe(
    "Time and capacity for a schedule-based autoscale rule",
  ).nullish(),
});

const AutoscaleRecurrence = z.looseObject({
  "timeZone": z.string().describe(
    "The time zone for the autoscale schedule times",
  ).nullish(),
  "schedule": z.array(AutoscaleSchedule).describe(
    "Array of schedule-based autoscale rules",
  ).nullish(),
});

const Autoscale = z.looseObject({
  "capacity": AutoscaleCapacity.describe("Parameters for load-based autoscale")
    .nullish(),
  "recurrence": AutoscaleRecurrence.describe(
    "Parameters for schedule-based autoscale",
  ).nullish(),
});

const HardwareProfile = z.looseObject({
  "vmSize": z.string().describe("The size of the VM").nullish(),
});

const SshPublicKey = z.looseObject({
  "certificateData": z.string().describe("The certificate for SSH.").nullish(),
});

const SshProfile = z.looseObject({
  "publicKeys": z.array(SshPublicKey).describe("The list of SSH public keys.")
    .nullish(),
});

const LinuxOperatingSystemProfile = z.looseObject({
  "username": z.string().describe("The username.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe("The password.")
    .nullish(),
  "sshProfile": SshProfile.describe("The SSH profile.").nullish(),
});

const OsProfile = z.looseObject({
  "linuxOperatingSystemProfile": LinuxOperatingSystemProfile.describe(
    "The Linux OS profile.",
  ).nullish(),
});

const VirtualNetworkProfile = z.looseObject({
  "id": z.string().describe("The ID of the virtual network.").nullish(),
  "subnet": z.string().describe("The name of the subnet.").nullish(),
});

const DataDisksGroups = z.looseObject({
  "disksPerNode": z.number().int().describe("The number of disks per node.")
    .nullish(),
  "storageAccountType": z.string().describe(
    "ReadOnly. The storage account type. Do not set this value.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "ReadOnly. The DiskSize in GB. Do not set this value.",
  ).nullish(),
});

const ScriptAction = z.looseObject({
  "name": z.string().describe("The name of the script action.").nullish(),
  "uri": z.string().describe("The URI to the script.").nullish(),
  "parameters": z.string().describe("The parameters for the script provided.")
    .nullish(),
});

const Role = z.looseObject({
  "name": z.string().describe("The name of the role.").nullish(),
  "minInstanceCount": z.number().int().meta({ sensitive: true }).describe(
    "The minimum instance count of the cluster.",
  ).nullish(),
  "targetInstanceCount": z.number().int().describe(
    "The instance count of the cluster.",
  ).nullish(),
  "VMGroupName": z.string().describe("The name of the virtual machine group.")
    .nullish(),
  "autoscale": Autoscale.describe("The autoscale configurations.").nullish(),
  "hardwareProfile": HardwareProfile.describe("The hardware profile.")
    .nullish(),
  "osProfile": OsProfile.describe("The operating system profile.").nullish(),
  "virtualNetworkProfile": VirtualNetworkProfile.describe(
    "The virtual network profile.",
  ).nullish(),
  "dataDisksGroups": z.array(DataDisksGroups).describe(
    "The data disks groups for the role.",
  ).nullish(),
  "scriptActions": z.array(ScriptAction).describe(
    "The list of script actions on the role.",
  ).nullish(),
  "encryptDataDisks": z.boolean().describe(
    "Indicates whether encrypt the data disks.",
  ).nullish(),
});

const ComputeProfile = z.looseObject({
  "roles": z.array(Role).describe("The list of roles in the cluster.")
    .nullish(),
});

const RuntimeScriptAction = z.looseObject({
  "name": z.string().describe("The name of the script action.").nullish(),
  "uri": z.string().describe("The URI to the script.").nullish(),
  "parameters": z.string().describe("The parameters for the script").nullish(),
  "roles": z.array(z.string()).describe(
    "The list of roles where script will be executed.",
  ).nullish(),
  "applicationName": z.string().describe(
    "The application name of the script action, if any.",
  ).nullish(),
});

const ApplicationGetHttpsEndpoint = z.looseObject({
  "accessModes": z.array(z.string()).describe(
    "The list of access modes for the application.",
  ).nullish(),
  "location": z.string().describe("The location of the endpoint.").nullish(),
  "destinationPort": z.number().int().describe(
    "The destination port to connect to.",
  ).nullish(),
  "publicPort": z.number().int().describe("The public port to connect to.")
    .nullish(),
  "privateIPAddress": z.string().describe(
    "The private ip address of the endpoint.",
  ).nullish(),
  "subDomainSuffix": z.string().describe(
    "The subdomain suffix of the application.",
  ).nullish(),
  "disableGatewayAuth": z.boolean().describe(
    "The value indicates whether to disable GatewayAuth.",
  ).nullish(),
});

const ApplicationGetEndpoint = z.looseObject({
  "location": z.string().describe("The location of the endpoint.").nullish(),
  "destinationPort": z.number().int().describe(
    "The destination port to connect to.",
  ).nullish(),
  "publicPort": z.number().int().describe("The public port to connect to.")
    .nullish(),
  "privateIPAddress": z.string().describe(
    "The private ip address of the endpoint.",
  ).nullish(),
});

const Errors = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
});

const ResourceId = z.looseObject({
  "id": z.string().describe("The azure resource id.").nullish(),
});

const IPConfigurationProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The private link configuration provisioning state, which only appears in the response.",
  ).nullish(),
  "primary": z.boolean().describe(
    "Indicates whether this IP configuration is primary for the corresponding NIC.",
  ).nullish(),
  "privateIPAddress": z.string().describe("The IP address.").nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The method that private IP address is allocated.",
  ).nullish(),
  "subnet": ResourceId.describe("The subnet resource id.").nullish(),
});

const IPConfiguration = z.looseObject({
  "id": z.string().describe("The private link IP configuration id.").nullish(),
  "name": z.string().describe("The name of private link IP configuration.")
    .nullish(),
  "type": z.string().describe("The type of the private link IP configuration.")
    .nullish(),
  "properties": IPConfigurationProperties.describe(
    "The private link ip configuration properties.",
  ).nullish(),
});

const PrivateLinkConfigurationProperties = z.looseObject({
  "groupId": z.string().describe(
    "The HDInsight private linkable sub-resource name to apply the private link configuration to. For example, 'headnode', 'gateway', 'edgenode'.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The private link configuration provisioning state, which only appears in the response.",
  ).nullish(),
  "ipConfigurations": z.array(IPConfiguration).describe(
    "The IP configurations for the private link service.",
  ).nullish(),
});

const PrivateLinkConfiguration = z.looseObject({
  "id": z.string().describe("The private link configuration id.").nullish(),
  "name": z.string().describe("The name of private link configuration.")
    .nullish(),
  "type": z.string().describe("The type of the private link configuration.")
    .nullish(),
  "properties": PrivateLinkConfigurationProperties.describe(
    "The private link configuration properties.",
  ).nullish(),
});

const ApplicationProperties = z.looseObject({
  "computeProfile": ComputeProfile.describe("The list of roles in the cluster.")
    .nullish(),
  "installScriptActions": z.array(RuntimeScriptAction).describe(
    "The list of install script actions.",
  ).nullish(),
  "uninstallScriptActions": z.array(RuntimeScriptAction).describe(
    "The list of uninstall script actions.",
  ).nullish(),
  "httpsEndpoints": z.array(ApplicationGetHttpsEndpoint).describe(
    "The list of application HTTPS endpoints.",
  ).nullish(),
  "sshEndpoints": z.array(ApplicationGetEndpoint).describe(
    "The list of application SSH endpoints.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the application.",
  ).nullish(),
  "applicationType": z.string().describe("The application type.").nullish(),
  "applicationState": z.string().describe("The application state.").nullish(),
  "errors": z.array(Errors).describe("The list of errors.").nullish(),
  "createdDate": z.string().describe("The application create date time.")
    .nullish(),
  "marketplaceIdentifier": z.string().describe("The marketplace identifier.")
    .nullish(),
  "privateLinkConfigurations": z.array(PrivateLinkConfiguration).describe(
    "The private link configurations.",
  ).nullish(),
});

const Application = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The constant value for the application name.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ApplicationProperties.describe(
    "The properties of the application.",
  ).nullish(),
  "etag": z.string().describe("The ETag for the application").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags for the application.",
  ).nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "applicationName": z.string().describe("Path parameter applicationName.")
    .optional(),
  "name": z.string().describe(
    "Name of the cluster-application-azureasyncoperation (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.HDInsight/clusters/applications/azureasyncoperations. Registered at `@swamp/azure/hdinsight/cluster-application-azureasyncoperation`. */
export const model = {
  type: "@swamp/azure/hdinsight/cluster-application-azureasyncoperation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, clusterName, applicationName, name",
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
        "Microsoft.HDInsight/clusters/applications/azureasyncoperations as last read from Azure",
      schema: Application,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the async operation status.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-application-azureasyncoperation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
